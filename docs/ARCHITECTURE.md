# 架构总览

这张图回答一个问题：**一条弹幕、一次发送、一份战报，分别经过哪几层、边界在哪。**

更多背景见 [README「它能做什么」](../README.md#它能做什么)。

## 1. 分层与数据流

```mermaid
flowchart LR
    subgraph Host["DSH 宿主"]
        UI["设置页 client.js<br/>（React，无构建）"]
        LLM["模型 / 会话"]
    end

    subgraph Plugin["插件 server（index.js，Node）"]
        ROUTE["HTTP 路由<br/>/dsh-bili-live/*"]
        TOOLS["MCP 工具层<br/>bili_live_*"]
        STORY["lib/story.mjs<br/>开播检测 / 草稿 / 战报 / 记忆"]
        CFG["config.json<br/>（设置页读写）"]
    end

    subgraph Py["Python 侧（独立 venv）"]
        MCP["python/live_mcp.py<br/>连接 B 站直播协议"]
        VIS["python/live_visual.py<br/>可选：抽帧（vision）"]
    end

    subgraph Local["本机文件（不离开这台机器）"]
        LOG["logs/danmaku.jsonl<br/>每次发送的结果"]
        CHAT["live-chat/&lt;room&gt;/danmaku.jsonl<br/>本场弹幕"]
        MEM["memory/&lt;room&gt;.json<br/>记忆卡"]
        REP["logs/reports/&lt;room&gt;/&lt;date&gt;.md<br/>下播战报"]
    end

    BILI["B 站公开接口 / 直播 WebSocket"]
    QQ["可选：本机 QQ 通知地址（webhook 白名单）"]

    UI --> ROUTE
    LLM --> TOOLS
    ROUTE --> STORY
    TOOLS --> STORY & MCP
    STORY --> CFG
    STORY --> LOG & MEM & REP
    MCP --> BILI
    MCP --> CHAT
    VIS --> CHAT
    STORY -.-> QQ
```

## 2. 每次动作经过谁

| 动作 | 路径 | 关键边界 |
| --- | --- | --- |
| 设置页点开关 | 浏览器 → `/dsh-bili-live/*` 路由 → `lib/story.mjs` / 配置 | 路由有 console-token / 同源栅栏，外部页面调不到 |
| 模型看弹幕 / 发弹幕 | MCP 工具 → `live_mcp.py` → B 站 | 发送默认只出草稿；`confirm=true` 才真发；总开关关着直接拒 |
| 开播检测 | 定时器（默认 300s）→ `checkRoom` | 只读公开接口；不用登录态 |
| 开场草稿 | 检测到开播 → `genDraft` → 设置页卡片 | 只写卡，**没有任何自动发送路径**；发送走后端同一发送闸 |
| 下播战报 | 检测到下播 → `reportBuild` → `reportText` → 本机 md | 统计由 `bili_live_report_stats` 在 Python 侧完成，**只回数量与匿名样本** |
| 记忆卡 | 设置页 / 模型 → `memory*.mjs` 函数 | 默认只展示摘要；原句按需取；删除/清空是真删文件 |

## 3. 为什么这样切分

- **插件 server 不直接连 B 站**：连接、心跳、协议都在 Python 侧（`live_mcp.py`），Node 侧只做编排与产品逻辑，换协议实现时不用动 UI。
- **产品化层（v0.6）只读已有数据**：草稿 / 战报 / 记忆都基于 `live-chat` 与 `logs` 里已经存在的东西，不新增采集能力——这是「不扩权」的架构表达。
- **设置页是一个自包含单文件**：`client.js` 用 `React.createElement` 直接写，不引入打包链；样式用宿主 CSS 变量，跟随主题。
- **零运行时依赖**：npm 包本体只有 JS + Python 脚本，重活（whisper / 抽帧）只在你显式打开对应开关时才起进程。
