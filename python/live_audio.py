#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""live_audio —— 直播间「听声音」worker（v0.4.0）

干一件事：把这个直播间的声音切成小段，转成带时间戳的文字，写进
  live-chat/<房间>/audio.jsonl
给上层（插件的自动陪聊 / 设置页 / 模型工具）当证据用。

链路：
  ① 解析直播间 HLS 地址（B站 web-room 播放信息接口，匿名可读）
  ② ffmpeg 拉流 → 16k 单声道 s16le PCM 走 stdout（不落盘）
  ③ 每 window 秒取一段（相邻段重叠 overlap 秒），喂给语音识别引擎
  ④ 完整文本追加 archive/<北京时间日期>/audio-*.jsonl（不自动裁剪）；audio.jsonl 仍是短期缓存

引擎：
  faster   —— faster-whisper（CPU int8；CTranslate2 只认 CUDA，AMD 卡开 cuda 必失败）
  whispercpp —— whisper.cpp 的 whisper-cli.exe（Vulkan 版能吃到 AMD 显卡）
  auto     —— 有 whisper.cpp 就用它，否则 faster-whisper

设备回退：请求 cuda/vulkan 但初始化失败时，把异常原文写进 audio.json 的 device_error，
然后自动退回 CPU —— 不静默假装成功，也不直接退出。

停止：同目录出现 stop.flag 就收工（和 live_chat_worker.py 一致）。
"""
import argparse
import atexit
import json
import os
import shutil
import subprocess
import sys
import tempfile
import threading
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta
from pathlib import Path
from live_archive import TextArchive, acquire_worker_lock, utc_now

SAMPLE_RATE = 16000
BYTES_PER_SEC = SAMPLE_RATE * 2  # s16le 单声道
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0 Safari/537.36")


# 这台机器上系统临时目录不可靠（AppData\Local\Temp 写入会被拒、tempfile 探测会卡住），
# 所以自己挑一个确定可写的目录，免得 whisper 写 wav 时把整条转写带崩。
_SCRATCH = {"dir": ""}


def ensure_scratch(home=None) -> str:
    if _SCRATCH["dir"]:
        return _SCRATCH["dir"]
    cands = [os.environ.get("DSH_BILI_LIVE_TMP", "")]
    if home:
        cands.append(str(Path(home) / "tmp"))
    cands += [os.environ.get("TEMP", ""), os.environ.get("TMP", ""), str(Path.cwd())]
    for cand in cands:
        if not cand:
            continue
        try:
            os.makedirs(cand, exist_ok=True)
            fd, probe = tempfile.mkstemp(prefix=".probe-", dir=cand)
            os.close(fd)
            os.unlink(probe)
            _SCRATCH["dir"] = cand
            return cand
        except Exception:
            continue
    return ""


def _mkdtemp(prefix: str):
    return tempfile.TemporaryDirectory(prefix=prefix, dir=(_SCRATCH["dir"] or None))


def now_iso() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def log(msg: str, fh=None) -> None:
    line = "[%s] %s" % (now_iso(), msg)
    print(line, flush=True)
    if fh is not None:
        try:
            fh.write(line + "\n")
            fh.flush()
        except Exception:  # noqa: BLE001
            pass


def write_json(path: Path, value: dict) -> None:
    try:
        tmp = path.with_suffix(".tmp")
        tmp.write_text(json.dumps(value, ensure_ascii=False, indent=2), encoding="utf-8")
        os.replace(str(tmp), str(path))
    except Exception:  # noqa: BLE001
        pass


# ────────────────────────── ① 拿直播流地址 ──────────────────────────

def resolve_stream_url(room_id: int) -> str:
    """返回可直接喂给 ffmpeg 的 HLS 地址；拿不到就抛 RuntimeError。"""
    qs = urllib.parse.urlencode({
        "room_id": room_id,
        "protocol": "0,1",
        "format": "0,1,2",
        "codec": "0,1",
        "qn": 10000,
        "platform": "web",
        "ptype": 8,
    })
    url = "https://api.live.bilibili.com/xlive/web-room/v2/index/getRoomPlayInfo?" + qs
    req = urllib.request.Request(url, headers={
        "User-Agent": UA,
        "Referer": "https://live.bilibili.com/",
        "Accept": "application/json",
    })
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8", "replace"))
    if int(data.get("code") or 0) != 0:
        raise RuntimeError("B站 播放信息接口报错：code=%s %s" % (data.get("code"), data.get("message")))
    playurl = ((data.get("data") or {}).get("playurl_info") or {}).get("playurl") or {}
    streams = playurl.get("stream") or []
    if not streams:
        raise RuntimeError("没拿到播放流（房间没开播，或者这个房间需要登录）")
    # Audio-only capture: prefer HTTP-FLV; this room's HLS CDN fails TLS reads.
    # Start with the alternate CDN, which passed the bounded PCM capture probe.
    def rank(stream):
        proto = str(stream.get("protocol_name") or "")
        return 0 if proto == "http_stream" else 1
    for stream in sorted(streams, key=rank):
        best = None
        for fmt in stream.get("format") or []:
            for codec in fmt.get("codec") or []:
                # base_url belongs to codec, not to its CDN url_info entries.
                base_url = str(codec.get("base_url") or "")
                if not base_url.startswith("/") or base_url.startswith("//"):
                    continue
                for info in reversed(codec.get("url_info") or []):
                    host = str(info.get("host") or "")
                    extra = str(info.get("extra") or "")
                    try:
                        origin = urllib.parse.urlsplit(host)
                        if (origin.scheme not in ("http", "https") or not origin.hostname
                                or origin.username or origin.password or origin.query or origin.fragment
                                or origin.path not in ("", "/")):
                            continue
                        origin.port  # Reject malformed port values before invoking ffmpeg.
                    except ValueError:
                        continue
                    candidate = host.rstrip("/") + base_url
                    if extra:
                        # Bilibili base_url may already end in ? or contain query fields.
                        separator = "" if candidate.endswith(("?", "&")) else ("&" if "?" in base_url else "?")
                        candidate += separator + extra.lstrip("?&")
                    if any(ch.isspace() or ord(ch) < 32 for ch in candidate):
                        continue
                    qn = int(codec.get("current_qn") or 0)
                    if best is None or qn > best[0]:
                        best = (qn, candidate)
        if best and best[1]:
            return best[1]
    raise RuntimeError("播放信息里没有可用的 url_info")


# ────────────────────────── ②③ 引擎 ──────────────────────────

# ────────────────────────── ⓞ 声音门禁：歌词 ≠ 主播 ──────────────────────────

MIN_SPEECH_SEC = 2.0


class MusicGate:
    """把唱歌 / 纯音乐剪掉，只把 speech 段交给 whisper。

    有 inaSpeechSegmenter 时用它的分段（唱标 music、歌里叠着说话标 speech）；
    没装就降级成「原样转写」，绝不因为门禁坏掉而中断听写。
    """

    def __init__(self, enabled: bool = True):
        self._seg = None
        self._disabled = not enabled or os.environ.get("DSH_BILI_LIVE_MUSIC_GATE", "1") == "0"
        self.disabled_reason = ""

    def _segmenter(self):
        if self._seg is None:
            from inaSpeechSegmenter import Segmenter  # 延迟导入：没装就降级
            self._seg = Segmenter()
        return self._seg

    def extract(self, pcm: bytes):
        """返回 (可用 pcm, info)。info 里有 speech/music 秒数与是否整段丢弃。"""
        info = {"gate": "off", "speech_sec": 0.0, "music_sec": 0.0, "dropped": False}
        if self._disabled:
            info["gate"] = "disabled"
            return pcm, info
        try:
            import wave
            seg = self._segmenter()
            with _mkdtemp("bili-live-gate-") as tmp:
                wav = Path(tmp) / "in.wav"
                with wave.open(str(wav), "wb") as wf:
                    wf.setnchannels(1)
                    wf.setsampwidth(2)
                    wf.setframerate(SAMPLE_RATE)
                    wf.writeframes(pcm)
                labels = seg(str(wav))
        except Exception as exc:  # noqa: BLE001
            self._disabled = True
            self.disabled_reason = "%s: %s" % (type(exc).__name__, exc)
            info["gate"] = "error"
            info["error"] = self.disabled_reason
            return pcm, info
        speech_idx = []
        for label, start, stop in labels:
            dur = max(0.0, float(stop) - float(start))
            if str(label) == "speech":
                info["speech_sec"] += dur
                speech_idx.append((float(start), float(stop)))
            else:
                info["music_sec"] += dur
        if info["speech_sec"] < MIN_SPEECH_SEC:
            info["gate"] = "music_only"
            info["dropped"] = True
            return b"", info
        if not speech_idx:
            info["gate"] = "error"
            return pcm, info
        chunks = []
        for start, stop in speech_idx:
            a = max(0, int(start * SAMPLE_RATE)) * 2
            b = min(len(pcm), int(stop * SAMPLE_RATE) * 2)
            if b > a:
                chunks.append(pcm[a:b])
        info["gate"] = "on"
        return b"".join(chunks), info


def text_quality(text: str, mean_prob: float = 1.0):
    """粗判这段转写像不像人话；返回 (ok, reason)。"""
    t = (text or "").strip()
    if len(t) < 4:
        return False, "too_short"
    cjk = sum(1 for ch in t if "\u4e00" <= ch <= "\u9fff")
    if cjk < 2:
        return False, "no_cjk"
    run = best = 1
    for i in range(1, len(t)):
        run = run + 1 if t[i] == t[i - 1] else 1
        best = max(best, run)
    if best >= 6:
        return False, "repeat"
    # 短语循环：whisper 遇到叠音/回声/背景音时，常整段重复同一个短句
    # （例：「这边有了这边有了这边有了」）。单字连续重复抓不到这种，
    # 用 n-gram 出现次数 + 覆盖率兜。
    gram_n = 4 if len(t) >= 8 else 2
    grams = {}
    for i in range(0, max(1, len(t) - gram_n + 1)):
        g = t[i:i + gram_n]
        grams[g] = grams.get(g, 0) + 1
    if grams:
        top_g, top_c = max(grams.items(), key=lambda kv: kv[1])
        if top_c >= 3 and top_c * gram_n >= len(t) * 0.6:
            return False, "phrase_loop"
    # 半句复制型重复：whisper 偶尔把同一句原样吐两遍
    # （例：「我这辆我都给水用了这辆我都给水用了」）。单字连续重复和 4-gram
    # 计数都抓不到（每段只出现 2 次），这里用「前后半段最长公共块」判。
    plain = "".join(ch for ch in t if ("\u4e00" <= ch <= "\u9fff") or ch.isalnum())
    pn = len(plain)
    if pn >= 10:
        half = pn // 2
        rn = pn - half
        prev = [0] * (rn + 1)
        best = 0
        for i in range(1, half + 1):
            cur = [0] * (rn + 1)
            for j in range(1, rn + 1):
                if plain[i - 1] == plain[half + j - 1]:
                    cur[j] = prev[j - 1] + 1
                    if cur[j] > best:
                        best = cur[j]
            prev = cur
        if best * 2 >= pn * 0.6:
            return False, "repeat_phrase"
    if mean_prob < 0.45:
        return False, "low_conf"
    return True, ""


class FasterWhisperEngine:
    name = "faster-whisper"

    def __init__(self, model: str, device: str, language: str):
        from faster_whisper import WhisperModel

        self.language = language or None
        self.device = device or "cpu"
        # cuda 用 float16 快；cpu 用 int8 省内存
        compute = "float16" if self.device == "cuda" else "int8"
        self._model = WhisperModel(model, device=self.device, compute_type=compute)
        self.compute_type = compute
        self.model_name = model

    def transcribe(self, pcm: bytes) -> str:
        import numpy as np

        audio = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768.0
        segments, _info = self._model.transcribe(
            audio,
            language=self.language,
            vad_filter=True,
            beam_size=1,
            condition_on_previous_text=False,
        )
        return "".join(seg.text for seg in segments).strip()


class WhisperCppEngine:
    name = "whisper.cpp"
    device = "vulkan"

    def __init__(self, binary: str, model_path: str, language: str,
                 vad_model: str = "", min_prob: float = 0.45, no_gpu: bool = False):
        if not Path(binary).is_file():
            raise RuntimeError("whisper.cpp 可执行文件不存在：%s" % binary)
        if not Path(model_path).is_file():
            raise RuntimeError("whisper.cpp 模型不存在：%s（要 ggml 格式的 .bin）" % model_path)
        self.binary = binary
        self.model_path = model_path
        self.language = language or "auto"
        # silero VAD 模型：有就开 --vad，把静音/纯噪声段先剔掉
        self.vad_model = vad_model if vad_model and Path(vad_model).is_file() else ""
        self.min_prob = float(min_prob)
        self.no_gpu = bool(no_gpu)
        self.device = "cpu" if self.no_gpu else "vulkan"

    def transcribe(self, pcm: bytes) -> str:
        return self.transcribe_ex(pcm)[0]

    def transcribe_ex(self, pcm: bytes):
        """返回 (text, mean_prob)。mean_prob 来自 -ojf 的 token 概率均值。"""
        import wave

        with _mkdtemp("bili-live-audio-") as tmp:
            wav = Path(tmp) / "chunk.wav"
            with wave.open(str(wav), "wb") as wf:
                wf.setnchannels(1)
                wf.setsampwidth(2)
                wf.setframerate(SAMPLE_RATE)
                wf.writeframes(pcm)
            out_prefix = Path(tmp) / "out"
            cmd = [
                self.binary,
                "-m", self.model_path,
                "-f", str(wav),
                "-l", self.language,
                "-ojf",             # JSON 全量输出（含 token 概率）
                "-of", str(out_prefix),
                "-np",              # 不要进度条
                "-mc", "0",         # 不要上文：上一窗的歌词/幻觉不能污染这一窗
                "-sns",             # 压掉 [音乐] (掌声) 这类非语音 token
            ]
            if self.no_gpu:
                cmd += ["-ng"]  # 纯 CPU 推理，不创建 Vulkan 上下文
            if self.vad_model:
                cmd += ["--vad", "-vm", self.vad_model, "-vt", "0.5"]
            proc = subprocess.run(cmd, capture_output=True, timeout=300,
                                 creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            jf = out_prefix.with_suffix(".json")
            if proc.returncode != 0 or not jf.is_file():
                raise RuntimeError("whisper.cpp 失败（%s）：%s" % (proc.returncode, (proc.stderr or b"")[-300:].decode("utf-8", "replace")))
            data = json.loads(jf.read_text(encoding="utf-8", errors="replace"))

        segs, probs = [], []
        for seg in data.get("transcription") or []:
            text = str(seg.get("text") or "").strip()
            if not text:
                continue
            ps = []
            for tok in seg.get("tokens") or []:
                piece = str(tok.get("text") or "")
                if piece.startswith("<|") and piece.endswith("|>"):
                    continue
                try:
                    ps.append(float(tok.get("p")))
                except (TypeError, ValueError):
                    pass
            mean_p = sum(ps) / len(ps) if ps else 1.0
            if mean_p < self.min_prob:
                continue
            segs.append(text)
            probs.extend(ps or [mean_p])
        return "".join(segs), (sum(probs) / len(probs) if probs else 0.0)


def _whisper_cpp_binary(home: Path, given: str) -> str:
    for c in (given, os.environ.get("DSH_BILI_LIVE_WHISPERCPP") or "", str(home / "bin" / "whisper-cli.exe"), str(home / "bin" / "main.exe"), shutil.which("whisper-cli") or ""):
        if c and Path(c).is_file():
            return str(c)
    return ""


def build_engine(args, home: Path):
    """返回 (engine, device_note)。设备失败会在 device_note 里留下异常原文。"""
    note = {"requested_device": args.device, "device_error": "", "fallback": False}
    binary = _whisper_cpp_binary(home, args.whispercpp) if args.engine in ("auto", "whispercpp") else ""
    model_bin = args.whispercpp_model or os.environ.get("DSH_BILI_LIVE_WHISPERCPP_MODEL") or str(home / "bin" / ("ggml-%s.bin" % args.model))
    vad_bin = (args.whispercpp_vad or os.environ.get("DSH_BILI_LIVE_WHISPERCPP_VAD")
               or str(home / "bin" / "ggml-silero-v6.2.0.bin"))

    def faster(device):
        return FasterWhisperEngine(args.model, device, args.language)

    # 1) 明确要 GPU 的那几条路
    if args.device in ("cuda", "gpu", "auto") and args.engine in ("auto", "faster") and not binary:
        if args.device != "auto":
            try:
                eng = faster("cuda")
                return eng, note
            except Exception as exc:  # noqa: BLE001
                note["device_error"] = "%s: %s" % (type(exc).__name__, exc)
                note["fallback"] = True
                log("GPU 初始化失败，退回 CPU —— " + note["device_error"])
    # 2) whisper.cpp（Vulkan 版能吃 AMD 卡）
    want_cpp_cpu = bool(getattr(args, "no_gpu", 0)) or args.engine == "whispercpp"
    if binary and (args.device != "cpu" or want_cpp_cpu) and args.engine in ("auto", "whispercpp"):
        try:
            return WhisperCppEngine(binary, model_bin, args.language, vad_bin, args.min_prob, bool(getattr(args, "no_gpu", 0))), note
        except Exception as exc:  # noqa: BLE001
            note["device_error"] = (note["device_error"] + " | " if note["device_error"] else "") + "%s: %s" % (type(exc).__name__, exc)
            note["fallback"] = True
            log("whisper.cpp 用不了，退回 CPU —— " + str(exc))
    # 3) CPU 兜底
    return faster("cpu"), note


# ────────────────────────── ④ 落盘与裁剪 ──────────────────────────

def append_line(path: Path, rec: dict) -> None:
    with path.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(rec, ensure_ascii=False) + "\n")


def trim(path: Path, keep_sec: float) -> int:
    """只留最近 keep_sec 秒的行；返回剩下的行数。"""
    cutoff = datetime.now().astimezone() - timedelta(seconds=keep_sec)
    keep = []
    dropped = 0
    try:
        lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    except Exception:  # noqa: BLE001
        return 0
    for line in lines:
        line = line.strip()
        if not line:
            continue
        try:
            rec = json.loads(line)
        except Exception:  # noqa: BLE001
            continue
        try:
            t = datetime.fromisoformat(str(rec.get("end") or rec.get("ts") or ""))
        except Exception:  # noqa: BLE001
            keep.append(rec)
            continue
        if t >= cutoff:
            keep.append(rec)
        else:
            dropped += 1
    if dropped:
        tmp = path.with_suffix(".tmp")
        tmp.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in keep), encoding="utf-8")
        os.replace(str(tmp), str(path))
    return len(keep)


# ────────────────────────── 主循环 ──────────────────────────

class PcmReader(threading.Thread):
    """把 ffmpeg 的 stdout 收进一个环形缓冲。

    转写一段要好几百毫秒到好几秒，这段时间主线程没法继续 read；如果直接在主线程读，
    ffmpeg 的管道会堵住，直播流就掉队了。所以读流单独开一个线程，主线程只管取窗口。
    """

    def __init__(self, stream, cap_bytes: int, step_bytes: int, chunk: int = 8000):
        super().__init__(daemon=True)
        self.stream = stream
        self.cap = max(cap_bytes, step_bytes * 2)
        self.step = max(1, step_bytes)
        self.chunk = max(1024, chunk)
        self.buf = bytearray()
        self.lock = threading.Lock()
        self.stop = False
        self.received_end = None
        self.received_bytes = 0
        self.dropped_bytes = 0

    def run(self) -> None:
        while not self.stop:
            try:
                block = self.stream.read(self.chunk)
            except Exception:  # noqa: BLE001
                break
            if not block:
                break
            with self.lock:
                self.buf.extend(block)
                self.received_end = datetime.now().astimezone()
                self.received_bytes += len(block)
                extra = len(self.buf) - self.cap
                if extra > 0:  # 转写跟不上就丢最旧的，宁可漏一句也不要堵死管道
                    extra += extra % 2  # Keep s16 samples aligned.
                    del self.buf[:extra]
                    self.dropped_bytes += extra

    def take(self, n: int):
        with self.lock:
            if len(self.buf) < n:
                return None
            # Oldest complete window, followed by a fixed hop: never re-transcribe
            # the same newest window while draining a buffered burst.
            pcm = bytes(self.buf[:n])
            start_byte = self.received_bytes - len(self.buf)
            capture_start = self.received_end - timedelta(seconds=len(self.buf) / BYTES_PER_SEC)
            capture_end = capture_start + timedelta(seconds=n / BYTES_PER_SEC)
            timing = {"capture_start": capture_start.isoformat(timespec="milliseconds"),
                      "capture_end": capture_end.isoformat(timespec="milliseconds"),
                      "sample_start": start_byte // 2, "sample_end": (start_byte + n) // 2,
                      "dropped_samples_total": self.dropped_bytes // 2,
                      "time_basis": "pcm_receive_estimate", "media_pts": None,
                      "upstream_latency_seconds": None}
            del self.buf[: min(self.step, len(self.buf))]
            return pcm, timing


def tail_text(path: Path, limit: int = 1200) -> str:
    try:
        with path.open("rb") as fh:
            try:
                fh.seek(0, os.SEEK_END)
                size = fh.tell()
                fh.seek(max(0, size - limit))
            except Exception:  # noqa: BLE001
                pass
            return fh.read().decode("utf-8", "replace").strip()
    except Exception:  # noqa: BLE001
        return ""


def main() -> int:
    ap = argparse.ArgumentParser(description="B站直播间语音转写 worker")
    ap.add_argument("--room", type=int, required=True)
    ap.add_argument("--dir", required=True, help="live-chat/<房间> 目录")
    ap.add_argument("--window", type=float, default=15.0, help="每段音频秒数")
    ap.add_argument("--overlap", type=float, default=2.0, help="相邻段重叠秒数")
    ap.add_argument("--keep", type=float, default=300.0, help="转录文本保留秒数")
    ap.add_argument("--model", default="small")
    ap.add_argument("--device", default="auto", choices=["auto", "cpu", "cuda", "gpu"])
    ap.add_argument("--engine", default="auto", choices=["auto", "faster", "whispercpp"])
    ap.add_argument("--no-gpu", type=int, default=0, help="1=只用 CPU（whisper.cpp 加 -ng，不碰显卡）")
    ap.add_argument("--language", default="zh")
    ap.add_argument("--ffmpeg", default="")
    ap.add_argument("--whispercpp", default="", help="whisper-cli.exe 路径")
    ap.add_argument("--whispercpp-model", default="", help="ggml 模型 .bin 路径")
    ap.add_argument("--whispercpp-vad", default="", help="silero VAD 模型路径（不给就找 bin/ggml-silero-*.bin）")
    ap.add_argument("--min-prob", type=float, default=0.45, help="token 平均置信度低于它就算没听清")
    ap.add_argument("--music-gate", default="0", choices=["0", "1"], help="1=用 inaSpeechSegmenter 剪掉唱歌段（默认 0：ina 依赖没装）")
    ap.add_argument("--ca-file", default="", help="TLS 根证书 PEM（gnutls 版 ffmpeg 没带 CA 时会验不过，默认找 bin/cacert.pem）")
    args = ap.parse_args()

    home = Path(os.environ.get("DSH_BILI_LIVE_HOME") or Path(__file__).parent).expanduser().resolve()
    ensure_scratch(home)
    d = Path(args.dir).expanduser().resolve()
    d.mkdir(parents=True, exist_ok=True)
    acquire_worker_lock(d, "audio")
    archive = TextArchive(d, args.room, "audio")
    status_path = d / "audio.json"
    jsonl_path = d / "audio.jsonl"
    stop_flag = d / "audio.stop.flag"
    log_path = d / "audio.log"

    window = max(5.0, float(args.window))
    overlap = max(0.0, min(float(args.overlap), window - 2.0))
    keep = max(60.0, float(args.keep))
    step = window - overlap

    status = {
        "capture_run_id": archive.run_id,
        "archive_root": str(archive.root),
        "pid": os.getpid(),
        "room": args.room,
        "started_at": now_iso(),
        "window": window,
        "overlap": overlap,
        "model": args.model,
        "requested_device": args.device,
        "no_gpu": bool(getattr(args, "no_gpu", 0)),
        "engine": "",
        "device": "",
        "device_error": "",
        "fallback": False,
        "segments": 0,
        "chars": 0,
        "skipped_music": 0,
        "dropped": 0,
        "gate": "off",
        "vad": "",
        "last_ok_at": "",
        "last_error": "",
        "state": "starting",
    }

    def record_abnormal_exit():
        # Runs on Python shutdown (including early returns), not hard process kills.
        if status.get("state") == "stopped":
            return
        status["state"] = "error"
        status["stopped_at"] = utc_now()
        status["last_error"] = status.get("last_error") or "Worker exited before normal capture shutdown; inspect audio.log/stderr"
        try:
            write_json(status_path, status)
        except Exception as exc:
            print("FATAL status write failed: " + str(exc), file=sys.stderr)
        try:
            archive.write("coverage", {"event": "capture_failed", "stopped_at": status["stopped_at"],
                                       "error": status["last_error"]})
        except Exception as exc:
            print("FATAL terminal archive write failed: " + str(exc), file=sys.stderr)

    atexit.register(record_abnormal_exit)
    with log_path.open("a", encoding="utf-8") as logf:
        write_json(status_path, status)
        log("启动：房间 %s，窗口 %.0fs/重叠 %.0fs，模型 %s，设备 %s" % (args.room, window, overlap, args.model, args.device), logf)

        engine, note = build_engine(args, home)
        status["device_error"] = note.get("device_error") or ""
        status["fallback"] = bool(note.get("fallback"))
        status["requested_device"] = note.get("requested_device") or args.device
        status["engine"] = getattr(engine, "name", "?")
        status["device"] = getattr(engine, "device", "cpu")
        status["state"] = "running"
        write_json(status_path, status)
        gate = MusicGate(enabled=args.music_gate != "0")
        status["gate"] = "on" if args.music_gate != "0" else "off"
        status["vad"] = getattr(engine, "vad_model", "") or ""
        write_json(status_path, status)
        log("引擎就绪：%s / %s（VAD=%s，声音门禁=%s）" % (status["engine"], status["device"],
                                                     "on" if status["vad"] else "off", status["gate"]), logf)
        if status["device_error"]:
            log("GPU 那条路失败了，已退回 CPU。原始报错：" + status["device_error"], logf)

        ffmpeg = args.ffmpeg or os.environ.get("DSH_BILI_LIVE_FFMPEG") or shutil.which("ffmpeg") or ""
        if not ffmpeg or not Path(ffmpeg).is_file():
            status["state"] = "error"
            status["last_error"] = "找不到 ffmpeg（用 --ffmpeg 指定，或设 DSH_BILI_LIVE_FFMPEG）"
            write_json(status_path, status)
            log(status["last_error"], logf)
            return 2

        # gnutls 版 ffmpeg 在 Windows 上不带 CA 包，拉 https 流会报
        # "Peer certificate failed verification"；有 PEM 就显式指定，证书照常校验。
        ca_file = ""
        for cand in (args.ca_file, os.environ.get("DSH_BILI_LIVE_CA_FILE") or "",
                     str(home / "bin" / "cacert.pem")):
            if cand and Path(cand).is_file():
                ca_file = cand
                break
        # 2026-11-23：B 站部分 CDN 节点（如 xxx.bilivideo.com 的 gotcha 系）证书链
        # 在 gnutls 下始终验不过（-ca_file 也救不回来），直播流本身没有凭证可泄露，
        # 因此默认关闭证书校验；要恢复严格校验就设 DSH_BILI_LIVE_TLS_STRICT=1。
        tls_args = (["-ca_file", ca_file] if ca_file else [])
        if os.environ.get("DSH_BILI_LIVE_TLS_STRICT") != "1":
            tls_args = tls_args + ["-tls_verify", "0"]
        status["ca_file"] = ca_file
        if not ca_file:
            log("没找到 CA 包（bin/cacert.pem），https 流可能验不过证书", logf)

        window_bytes = round(window * SAMPLE_RATE) * 2
        step_bytes = round(step * SAMPLE_RATE) * 2
        window = window_bytes / BYTES_PER_SEC
        step = step_bytes / BYTES_PER_SEC
        overlap = window - step
        fail_count = 0

        while not stop_flag.exists():
            try:
                stream_url = resolve_stream_url(args.room)
            except Exception as exc:  # noqa: BLE001
                status["last_error"] = "拿流地址失败：%s: %s" % (type(exc).__name__, exc)
                status["state"] = "waiting_stream"
                write_json(status_path, status)
                log(status["last_error"], logf)
                fail_count += 1
                # 房间没开播就挂着等，不退出：主播随时可能开播。
                # （旧逻辑等 5 次就 return 3 退出，进程没了但 audio.json 里的 pid 还留着，
                #   之后这个 pid 被系统复用，start 以为「已经在听」、stop 还差点去 kill 别人的进程。）
                if fail_count == 1 or fail_count % 12 == 0:
                    log("还没开播 / 拿不到流，继续挂着等（第 %d 次）" % fail_count, logf)
                    write_json(status_path, status)  # 刷新心跳
                time.sleep(min(60, 6 * fail_count))
                continue
            fail_count = 0
            cmd = [
                ffmpeg,
                "-nostdin", "-hide_banner", "-loglevel", "error",
                *tls_args,
                "-reconnect", "1", "-reconnect_streamed", "1", "-reconnect_delay_max", "5",
                "-user_agent", UA,
                "-headers", "Referer: https://live.bilibili.com/\r\n",
                "-i", stream_url,
                "-vn", "-ac", "1", "-ar", str(SAMPLE_RATE),
                "-f", "s16le", "-",
            ]
            log("开始拉流（%s）tls=%s" % (urllib.parse.urlsplit(stream_url).hostname, tls_args), logf)
            err_path = d / "audio.ffmpeg.log"
            errf = None
            try:
                errf = err_path.open("ab")
                proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=errf,
                                        creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0))
            except Exception as exc:  # noqa: BLE001
                if errf is not None:
                    errf.close()
                archive.write("coverage", {"event": "connection_failed", "error_type": type(exc).__name__})
                status["last_error"] = "ffmpeg 起不来：%s" % exc
                write_json(status_path, status)
                log(status["last_error"], logf)
                time.sleep(5)
                continue

            # 读流在单独线程里，转写期间 ffmpeg 也不会被堵住
            reader = PcmReader(proc.stdout, cap_bytes=window_bytes * 4, step_bytes=step_bytes, chunk=BYTES_PER_SEC // 2)
            connection_id = utc_now()
            try:
                reader.start()
                archive.write("coverage", {"event": "stream_connected", "connection_id": connection_id})
                while not stop_flag.exists():
                    packet = reader.take(window_bytes)
                    if packet is None:
                        if not reader.is_alive():
                            break
                        time.sleep(0.2)
                        continue
                    pcm, timing = packet
                    timing["connection_id"] = connection_id
                    timing["recognition_started_at"] = utc_now()
                    try:
                        usable, gate_info = gate.extract(pcm)
                        if not usable:
                            status["skipped_music"] += 1
                            status["gate"] = "music_only"
                            status["state"] = "running"
                            write_json(status_path, status)
                            log("这段是唱歌/纯音乐，跳过（音乐 %.1fs / 说话 %.1fs）" % (
                                gate_info.get("music_sec", 0.0), gate_info.get("speech_sec", 0.0)), logf)
                            continue
                        if hasattr(engine, "transcribe_ex"):
                            text, mean_prob = engine.transcribe_ex(usable)
                        else:
                            text, mean_prob = engine.transcribe(usable), 1.0
                    except Exception as exc:  # noqa: BLE001
                        archive.write("coverage", {"event": "transcription_failed", **timing,
                                                   "error_type": type(exc).__name__})
                        status["last_error"] = "转写失败：%s: %s" % (type(exc).__name__, exc)
                        write_json(status_path, status)
                        log(status["last_error"], logf)
                        if isinstance(engine, WhisperCppEngine):
                            # Vulkan errors occur during inference, not the file-only constructor.
                            status["device_error"] = "%s: %s" % (type(exc).__name__, exc)
                            status["fallback"] = True
                            write_json(status_path, status)
                            log("Vulkan 失败，保留原始报错并切换 CPU：" + status["device_error"], logf)
                            try:
                                engine = FasterWhisperEngine(args.model, "cpu", args.language)
                                status["engine"] = engine.name
                                status["device"] = "cpu"
                            except Exception as cpu_exc:
                                status["state"] = "error"
                                status["last_error"] += " | CPU fallback: %s: %s" % (type(cpu_exc).__name__, cpu_exc)
                                write_json(status_path, status)
                                return 4
                            write_json(status_path, status)
                        time.sleep(1)
                        continue
                    completed_at = utc_now()
                    ok, why = text_quality(text, mean_prob)
                    quality = {"ok": ok, "reason": why, "mean_prob": round(mean_prob, 3)}
                    full_rec = {**timing, "ts": timing["capture_start"],
                                "end": timing["capture_end"], "recognition_completed_at": completed_at,
                                "dur": window, "text": text, "text_truncated": False,
                                "engine": status["engine"], "model": args.model,
                                "overlap_seconds": overlap, "gate": gate_info, "quality": quality,
                                "status": "ok" if (text and ok) else ("dropped" if text else "empty")}
                    archived = archive.write("audio", full_rec)
                    if not ok and text:
                        status["dropped"] += 1
                        write_json(status_path, status)
                    if text and ok:
                        rec = {
                            **archived,
                            "ts": timing["capture_start"],
                            "end": timing["capture_end"],
                            "dur": window,
                            "text": text[:400],
                            "text_truncated": len(text) > 400,
                            "engine": status["engine"],
                        }
                        append_line(jsonl_path, rec)
                        status["segments"] += 1
                        status["chars"] += len(text)
                        status["last_ok_at"] = completed_at
                        status["last_error"] = ""
                        status["state"] = "running"
                        if status["segments"] % 5 == 1:
                            status["kept_lines"] = trim(jsonl_path, keep)
                        write_json(status_path, status)
                        log("听到：" + text[:80], logf)
                    else:
                        if text:
                            log("这段转写不像人话（%s），丢掉：%s" % (why, text[:60]), logf)
                        status["last_ok_at"] = now_iso()
                        write_json(status_path, status)
            finally:
                reader.stop = True
                try:
                    proc.kill()
                    proc.wait(timeout=5)
                    reader.join(timeout=2)
                except Exception:  # noqa: BLE001
                    pass
                try:
                    errf.close()
                except Exception:  # noqa: BLE001
                    pass
                archive.write("coverage", {"event": "stream_disconnected",
                                           "connection_id": connection_id,
                                           "dropped_samples_total": reader.dropped_bytes // 2,
                                           "buffered_samples_at_stop": len(reader.buf) // 2})
            err = tail_text(err_path)
            if stop_flag.exists():
                break
            status["last_error"] = ("ffmpeg 断流：" + err[-300:]) if err else "ffmpeg 断流（没有报错输出）"
            status["state"] = "reconnecting"
            write_json(status_path, status)
            log(status["last_error"] + "，5 秒后重连", logf)
            time.sleep(5)

        archive.write("coverage", {"event": "capture_stopped", "stopped_at": utc_now()})
        status["state"] = "stopped"
        status["stopped_at"] = now_iso()
        write_json(status_path, status)
        log("收工", logf)
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except KeyboardInterrupt:
        raise SystemExit(0)
