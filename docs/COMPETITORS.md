# 竞品与同类项目对比

> **调研目的**：查清 B站直播弹幕方向上已经有哪些真实存在的开源项目、它们各自占住哪一段，从而说明 dsh-bili-danmaku-lite 在这条谱系里的位置——和谁功能重叠、和谁是上下游、哪些事它刻意不做。**调研日期：2026-12-06**。star 数与最近提交时间取自当日 GitHub API / npm registry / PyPI 快照；查不到的写「未查到」，不确定的标「待核实」。

## 对比表格

分类：① 弹幕获取 / 协议库 ② 录制与后处理工具 ③ AI 陪聊 / 虚拟主播 ④ 桌面与插件式集成

| 项目（类别） | 定位（一行） | 登录 / 凭证 | 部署方式 | AI 能力 | 隐私 | 维护状态 |
| --- | --- | --- | --- | --- | --- | --- |
| **[blivedm](https://github.com/xfgryujk/blivedm)**<br>① 协议库 | Python 收 B站直播弹幕的库，支持网页端与直播开放平台两种接法 | 网页端匿名可用；开放平台需应用密钥（部分字段是否需 Cookie 待核实） | pip / uv（未发布 PyPI，需从 git 安装） | 无 | 本地库，自身不外发数据 | 1,423★；2026-08-15 有提交 |
| **[bilibili-live-ws](https://github.com/simon300000/bilibili-live-ws)**<br>① 协议库 | Node/npm 的 B站直播开放平台长连接客户端；7.0 起只接受开放平台参数 | 必须开放平台认证（auth_body + wss_link），不接受裸 token / 房间号 | npm（Node.js 或浏览器） | 无 | 本地 / 浏览器；签名与密钥应在服务端 | 330★；仓库 2026-08-12 有提交，但 npm 最新版仍为 6.3.1（2023-07），7.0 是否已发包待核实 |
| **[blive-ws](https://github.com/champkeh/blive-ws)**<br>① 协议库 | B站直播间 WebSocket 代理服务，可自部署或连公共实例，免鉴权 | 无需 | Node 服务 / Deno Deploy | 无 | 自部署即本地；公共实例 wss://blive.deno.dev 属第三方中转 | 84★；最后提交 2024-01-31（约两年未更新） |
| **[BililiveRecorder](https://github.com/BililiveRecorder/BililiveRecorder)**<br>② 录制 | 录播姬：开播自动录制、修复断流，并录制配套弹幕 XML | 不登录即可录制；原画 / 受限房间是否需 Cookie 待核实 | Windows 安装包 / CLI（Linux、macOS）/ Docker | 无 | 本地录像与弹幕文件 | 4,927★；2026-11-24 有提交 |
| **[biliup](https://github.com/biliup/biliup)**<br>② 录制 | 自动直播录制 + 投稿 / 搬运的命令行与服务端工具，边录边传 | 录制可匿名；投稿 / 搬运需 B站登录（扫码或 Cookie） | Rust 二进制 / CLI | 无 | 本地录制，成品上传到 B站或云端 | 5,696★；2026-12-04 有提交 |
| **[DDTV](https://github.com/CHKZL/DDTV)**<br>② 录制 | 多窗口看播、开播提醒、自动录制 / 合并 / 转码的跨平台工具 | 观看与录制匿名；部分功能是否需登录待核实 | C# 桌面 / 跨平台 | 无 | 本地 | 1,501★；2026-11-24 有提交 |
| **[biliLive-tools](https://github.com/renmu123/biliLive-tools)**<br>② 录制 | 直播一站式后处理：录制、弹幕转 ASS、压制、上传，可接录播姬等 webhook | 向 B站上传需登录 | 桌面 GUI / CLI（TypeScript） | 无 | 本地处理，成品上传到 B站 | 1,761★；2026-12-04 有提交 |
| **[AI-Vtuber](https://github.com/Ikaros-521/AI-Vtuber)**<br>③ AI 陪聊 | 多 LLM 驱动的虚拟主播，可在 B站等直播中与观众实时互动并 TTS 变声 | 需自备 LLM API key；B站接入方式待核实 | Python 本地 | 有（多 LLM + TTS + 变声） | 本地运行；LLM 多为云端，可接本地 ollama | 4,667★；2026-11-08 有提交（该仓是上游的二次开发 fork，上游 sandboxdream/AI-Vtuber 已停更） |
| **[WhaleTalk-（鲸语）](https://github.com/helplesspur/WhaleTalk-)**<br>③ AI 陪聊 | Windows 本机 B站 / 抖音直播 AI 语音助手：弹幕→LLM→GPT-SoVITS→Live2D 口型 | B站扫码登录；自备 Qoder / OpenAI 兼容 key | Windows 本机 Python（TTS 需 NVIDIA GPU） | 有（LLM + 本地 TTS + Live2D） | 本地运行；TTS 本地，LLM 走云端 API | 47★；2026-11-05 有提交（新项目） |
| **[digital-human-livestream](https://github.com/l11223/digital-human-livestream)**<br>③ AI 陪聊 | 基于 LiveTalking 的数字人直播系统：DeepSeek 对话 + B站弹幕互动 + 内容过滤 | 需 DeepSeek key；推流需直播平台凭证 | Python + GPU 本地 | 有（LLM + 数字人渲染 + TTS） | 本地运行；LLM 云端 | 179★；2026-02-14 有提交（近 10 个月无更新） |
| **[BiliBili-AI-Danmaku](https://github.com/xgxdmx/BiliBili-AI-Danmaku)**<br>③ AI 陪聊 | Electron 桌面「弹幕姬」：监听弹幕，按关键词或 LLM 以弹幕形式回发直播间 | B站扫码登录自动取 Cookie；需 OpenAI 兼容或 Ollama key | Electron 桌面（内置 Python 核心） | 有（云端 API 或本地 Ollama） | 本地运行；可选本地 Ollama | 14★；2026-08-23 有提交（个人小项目） |
| **[nonebot-plugin-bililive](https://pypi.org/project/nonebot-plugin-bililive/)**<br>④ 插件集成 | NoneBot2 插件：把 UP 主直播与动态消息推送到 QQ 群或私聊 | 需 QQ 协议端；B站订阅侧凭证待核实 | Python（NoneBot2 自托管） | 无（可在 NoneBot 侧另接 LLM） | 自托管本地；消息经 QQ | PyPI 2.2.0（2026-06-22）；GitHub star 未查到 |
| **[koishi-plugin-adapter-bilibili-dm](https://www.npmjs.com/package/koishi-plugin-adapter-bilibili-dm)**<br>④ 插件集成 | Koishi 的 B站适配器：扫码登录后可进直播间监听弹幕 | 扫码登录 | npm（Koishi 自托管） | 无（依赖上层插件） | 本地；消息经 IM 平台 | npm 2.8.5（2026-08-29）；GitHub star 未查到 |
| **[bilibili-mcp-server](https://github.com/zmq175/bilibili-mcp-server)**<br>④ 插件集成 | B站 MCP Server：给 Claude 桌面查直播状态 / 粉丝牌 / 历史弹幕，带 ASR 与视觉分析 | 需 B站 Cookie 或登录（待核实） | MCP stdio（Python + uv），配置进 Claude Desktop | 有（由宿主模型调用） | 本地 MCP 进程；模型推理在云端 | 1★；2026-03-10 有提交（个人小项目） |

## 这个项目的定位差异

1. **它站在「管道」和「主播替身」之间。** 上表前两类的共同点是「把流和弹幕搬下来」——采集、录制、转码、投稿；后两类追求「让一个角色自动说话」——LLM、TTS、数字人、Live2D。dsh-bili-danmaku-lite 是第三类里更薄的一种：它只做「进房间、看弹幕、必要时说一句、挂着听」，不录制、不合成语音、不做形象呈现，把「怎么想、说什么」交回宿主（DSH 的人格与记忆）。
2. **默认值取向相反。** 采集库大多匿名即可收（blivedm），协议库走开放平台鉴权（bilibili-live-ws），机器人方案多是登录一次后全站可进、命中关键词即回复。本项目把默认值压到最保守：放行名单为空即全拒、发弹幕总开关默认关、单条发送需确认、每房间 60 秒 1 条并写入日志——代价是配置更重，不能开箱即聊。
3. **依赖与能力边界成正比。** 竞品常需要 Python 环境、Electron、GPU、数据库或常驻服务；本项目是 npm 包本体，只有语音转写按需拉起独立 venv，闲时几乎不占资源，因此能力也更窄（主包无录制、无 TTS、无画面理解，视觉能力在 vision 分支）。「数据全在本机」在本项目和多数本地类竞品上都只覆盖弹幕、日志与记忆，LLM 推理通常仍走云端 API，除非用户自己接本地模型。
4. **所以它是互补而非替代。** 想留档、切片、投稿，录播姬与 biliup 是更合适的工具；想要完整的虚拟主播呈现，AI-Vtuber、WhaleTalk- 这类项目更对路。本项目适合「在 DSH 里陪某个房间、并且始终保留人工闸门」的场景，这也是它和上面所有项目最大的区别。

## 参考链接

- blivedm：<https://github.com/xfgryujk/blivedm>（协议说明：<https://open-live.bilibili.com/document/657d8e34-f926-a133-16c0-300c1afc6e6b>）
- bilibili-live-ws：<https://github.com/simon300000/bilibili-live-ws>（npm：<https://www.npmjs.com/package/bilibili-live-ws>）
- blive-ws：<https://github.com/champkeh/blive-ws>
- BililiveRecorder：<https://github.com/BililiveRecorder/BililiveRecorder>（文档：<https://rec.danmuji.org>）
- biliup：<https://github.com/biliup/biliup>
- DDTV：<https://github.com/CHKZL/DDTV>
- biliLive-tools：<https://github.com/renmu123/biliLive-tools>
- AI-Vtuber：<https://github.com/Ikaros-521/AI-Vtuber>（上游：<https://github.com/sandboxdream/AI-Vtuber>）
- WhaleTalk-（鲸语）：<https://github.com/helplesspur/WhaleTalk->
- digital-human-livestream：<https://github.com/l11223/digital-human-livestream>
- BiliBili-AI-Danmaku：<https://github.com/xgxdmx/BiliBili-AI-Danmaku>
- nonebot-plugin-bililive：<https://pypi.org/project/nonebot-plugin-bililive/>
- koishi-plugin-adapter-bilibili-dm：<https://www.npmjs.com/package/koishi-plugin-adapter-bilibili-dm>
- bilibili-mcp-server：<https://github.com/zmq175/bilibili-mcp-server>
- 数据口径：GitHub REST API（/repos/{owner}/{repo}，star 与 pushed_at）、npm registry、PyPI JSON API，均于 2026-12-06 查询。
