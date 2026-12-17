// Generated from ui/panel.jsx and ui/panel.css. See ui/build.mjs.
window.__ModuleLoader__.load({
  id: "dsh-bili-danmaku-lite",
  factory: (require) => {
    const React = require("react");
    const { useState, useEffect, useRef, useCallback } = React;
    const css = '/* Everything is scoped to this DSH settings section. */\n.bl-studio {\n  --ink:#152d3d;--sub:#526777;--hint:#637788;--line:#dce5eb;--fine:#e8eef2;\n  --surface:#fff;--inset:#f5f8fa;--soft:#ebf6f6;--brand:#006e70;--solid:#00797b;\n  --hover:#00696b;--positive:#10714e;--mint:#e6f7ed;--red:#b52a44;--rose:#fff0f2;\n  --gold:#915602;--sand:#fff5da;--ring:#159f9c;--inactive:#a0b0bb;\n  --shade:0 2px 4px #20344205,0 6px 20px #24344404;\n  container:studio / inline-size;\n  font:14px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei UI","Microsoft YaHei",sans-serif;\n  font-variant-numeric:tabular-nums;\n  display:block;min-width:0;width:100%;max-width:1200px;margin:0 auto;\n  color:var(--ink);color-scheme:light;isolation:isolate;overflow-wrap:anywhere;\n  padding:2px 0 18px;scroll-margin-top:22px;\n}\n.bl-studio.night {\n  color-scheme:dark;--ink:#eef5fa;--sub:#c1cdda;--hint:#a3b4c1;--line:#384653;--fine:#313c48;\n  --surface:#202934;--inset:#18212c;--soft:#183c40;--brand:#67ded3;--solid:#007f80;\n  --hover:#006b6c;--positive:#71dfb2;--mint:#113d34;--red:#ffa1ad;--rose:#482632;\n  --gold:#ffce80;--sand:#443420;--ring:#64cfc7;--inactive:#53677b;--shade:none;\n}\n/* Chromium in the 0.3 desktop host supports CSS nesting and container queries. */\n.bl-studio {\n  &, & * {box-sizing:border-box}\n  & :is(button,select,input,textarea){font:inherit;font-size:13px;letter-spacing:inherit;color:inherit;margin:0;min-width:0}\n  & :is(button,input,textarea,select,summary):focus-visible {outline:3px solid color-mix(in srgb,var(--ring) 45%,transparent);outline-offset:2px}\n  & button{background:none;padding:0;cursor:pointer;border:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background-color .14s,color .14s,border-color .14s,box-shadow .14s,transform .14s}\n  & button:not(:disabled):active{transform:translateY(1px)}\n  & :is(button,input,select,textarea):disabled{opacity:.55;cursor:not-allowed}\n  & :is(input,textarea,select){width:100%;border:1px solid var(--line);background:var(--inset);border-radius:9px;min-height:37px;padding:7px 11px;line-height:1.55;box-shadow:none;transition:border-color .15s,background-color .15s}\n  & :is(select,input,textarea):enabled:hover{border-color:color-mix(in srgb,var(--brand) 45%,var(--line))}\n  & :is(select,input,textarea):focus{outline:0;border-color:var(--ring);box-shadow:0 0 0 3px color-mix(in srgb,var(--ring) 13%,transparent);background:var(--surface)}\n  & :is(input,textarea)::placeholder{color:var(--hint);opacity:1}\n  & textarea{resize:vertical;display:block}\n  & select{cursor:pointer;text-overflow:ellipsis}\n  & label{display:grid;min-width:0;gap:6px;font-weight:550;color:var(--sub);font-size:13px}\n  & label :is(input,textarea,select){font-weight:400;color:var(--ink)}\n  & svg{flex:none;vertical-align:middle}\n  & :is(h2,h3,p,pre,blockquote){margin:0}\n  & strong{font-weight:600;line-height:1.55}\n  & p,& small,& .mono{color:var(--hint);font-size:12px;line-height:1.65;font-weight:400}\n  & p{font-size:13px;color:var(--sub)}\n  & .mono{font-family:"Cascadia Mono",Consolas,monospace}\n  & .grow{flex:1;min-width:0}\n  & .spacer{flex:1}\n  & .btn{min-height:35px;line-height:1.4;flex:none;max-width:100%;font-weight:550;padding:7px 13px;border:1px solid var(--line);background:var(--surface);border-radius:9px;color:var(--sub)}\n  & .btn:not(:disabled):hover{color:var(--brand);background:var(--soft);border-color:color-mix(in srgb,var(--brand) 35%,var(--line))}\n  & .btn.primary{background:var(--solid);color:white;border-color:transparent;box-shadow:0 2px 3px #00434410}\n  & .btn.primary:not(:disabled):hover{color:white;background:var(--hover)}\n  & .btn.primary:disabled{background:var(--inset);color:var(--hint);border-color:var(--line);box-shadow:none;opacity:1}\n  & .btn.link{padding:4px 6px;color:var(--brand);background:transparent;border:0;min-height:28px}\n  & .btn.danger{color:var(--red)}\n  & .btn.danger:not(:disabled):hover{background:var(--rose);color:var(--red);border-color:var(--red)}\n  & .sw{height:24px;width:42px;flex:0 0 42px;padding:3px;background:var(--inactive);border-radius:20px;justify-content:start}\n  & .sw i{width:18px;height:18px;background:white;display:block;border-radius:50%;box-shadow:0 1px 4px #12212b33;transition:transform .2s ease}\n  & .sw[aria-checked=true]{background:var(--solid)}\n  & .sw[aria-checked=true] i{transform:translateX(18px)}\n  & .mast{isolation:isolate;position:relative;display:flex;align-items:center;gap:15px;overflow:hidden;padding:19px 22px;background:linear-gradient(112deg,#102b3d 0%,#153b50 50%,#08565c);color:#fff;border-radius:17px;min-height:102px}\n  & .mast .lines{position:absolute;right:0;bottom:0;width:57%;height:100%;opacity:.42;color:#71e8d3;z-index:-1;pointer-events:none;mask-image:linear-gradient(90deg,transparent,#000 38%,#0008)}\n  & .brand{background:#1a4c59;border:1px solid #70d5c255;color:#83f1db;border-radius:15px;display:grid;place-items:center;width:49px;height:49px;box-shadow:inset 0 1px 0 #ffffff15}\n  & .mast h2{font-size:21px;letter-spacing:.02em;font-weight:650;line-height:1.35;color:#fff;margin-bottom:5px}\n  & .facts{display:flex;gap:3px 15px;flex-wrap:wrap}\n  & .facts button{color:#d6ecf0;font-size:12px;background:none;min-height:20px}\n  & .facts button:hover{text-decoration:underline;text-underline-offset:3px}\n  & .facts i{width:6px;height:6px;background:#aac6d1;border-radius:100%;display:inline-block}\n  & .facts i.good{background:#5aefc0;box-shadow:0 0 0 3px #46e1b113}\n  & .facts i.caution{background:#ffd287}\n  & .refresh{display:grid;justify-items:end;gap:4px}\n  & .refresh small{color:#c9e1ea;font-size:11px;white-space:nowrap}\n  & .refresh .btn{border-color:#ffffff38;background:#123646b8;color:white;min-height:32px;padding:6px 12px}\n  & .refresh .btn:hover:not(:disabled){background:#27606a;color:white;border-color:#ffffff66}\n  & .refresh .btn:disabled svg{animation:blSpin 1.1s linear infinite}\n  & .dock{position:sticky;top:0;z-index:4;background:var(--surface);border:1px solid var(--line);border-radius:13px;margin:12px 0 16px;box-shadow:var(--shade)}\n  & nav{display:grid;grid-template-columns:repeat(6,auto);gap:3px;padding:5px}\n  & nav button{position:relative;min-height:37px;border-radius:9px;color:var(--sub);font-weight:550;white-space:nowrap;padding:6px 5px}\n  & nav button:hover{background:var(--inset)}\n  & nav button[aria-current]{background:var(--soft);color:var(--brand);font-weight:650}\n  & nav b,& .count{border-radius:20px;background:var(--inset);font-size:11px;padding:1px 6px;font-weight:600}\n  & nav b{background:var(--sand);color:var(--gold)}\n  & .notice{display:flex;align-items:center;gap:9px;padding:9px 14px;color:var(--positive);background:var(--mint);border-radius:0 0 12px 12px;font-size:13px;max-height:112px;overflow:auto}\n  & .notice.bad{background:var(--rose);color:var(--red)}\n  & .summary{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-radius:15px;background:var(--surface);border:1px solid var(--line);overflow:hidden;box-shadow:var(--shade)}\n  & .summary button{position:relative;align-items:start;flex-direction:column;gap:5px;padding:15px 18px 14px}\n  & .summary button:hover{background:var(--inset)}\n  & .summary button+button:before{content:"";position:absolute;left:0;top:18%;bottom:18%;border-left:1px solid var(--fine)}\n  & .summary span{display:flex;align-items:center;gap:7px;font-size:12px;color:var(--sub)}\n  & .summary span svg{color:var(--brand)}\n  & .summary button:nth-child(2) span svg{color:#4485d9}\n  & .summary button:nth-child(3) span svg{color:#9971cb}\n  & .summary button:nth-child(4) span svg{color:#dc8948}\n  & .summary b{font-size:26px;font-weight:600;line-height:1.2;letter-spacing:-.025em}\n  & .summary button>svg{position:absolute;right:13px;bottom:18px;color:var(--hint);opacity:.65}\n  & .inbox{padding:12px 15px;display:flex;color:var(--gold);background:var(--sand);border-radius:10px;gap:8px;text-align:left}\n  & .inbox strong{flex:1}\n  & .page,& .deskgrid{display:grid;grid-template-columns:minmax(0,1fr);gap:15px}\n  & .page{animation:blIn .19s ease-out}\n  & .deskgrid>div{min-width:0;scroll-margin-top:96px}\n  & .box{min-width:0;display:flex;flex-direction:column;gap:13px;padding:18px 20px 20px;border:1px solid var(--line);background:var(--surface);border-radius:15px;box-shadow:var(--shade)}\n  & .boxhead{display:flex;align-items:center;gap:9px;min-height:27px}\n  & .boxhead>svg{color:var(--brand)}\n  & .boxhead h3{font-size:15px;font-weight:650;flex:1;color:var(--ink);line-height:1.45}\n  & .boxhead>.btn.link{margin-right:-5px}\n  & .boxhead+p{margin-top:-5px}\n  & .line,& .roomline,& .inline,& .row{display:flex;align-items:center;gap:9px;min-width:0;flex-wrap:wrap}\n  & .line,& .roomline{padding:5px 0;gap:11px}\n  & .inline{gap:4px 9px}\n  & .roomline{flex-wrap:nowrap}\n  & .line .grow{flex-basis:145px}\n  & .roomicon{flex:none;width:36px;height:36px;display:grid;place-items:center;border-radius:11px;background:var(--inset);color:var(--hint)}\n  & .roomicon.on{background:var(--mint);color:var(--positive)}\n  & .line p,& .roomline p{font-size:12px;color:var(--hint);margin-top:3px}\n  & .roomline+.roomline,& .line+.line{border-top:1px solid var(--fine);padding-top:13px}\n  & .row>input,& .row>select{flex:1 1 140px;min-width:0;max-width:100%;width:0}\n  & .row>input[type=number]{max-width:104px;flex-basis:76px}\n  & .row>label{display:inline-block}\n  & .pair,& .options{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}\n  & .options button{display:grid;grid-template-columns:1fr auto;gap:2px;text-align:left;padding:11px 14px;background:var(--inset);border:1px solid var(--line);border-radius:10px}\n  & .options small{grid-row:2;grid-column:1/-1}\n  & .options button[aria-pressed=true],& .options button:hover{color:var(--brand);border-color:var(--brand);background:var(--soft)}\n  & .formblock{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;border-top:1px solid var(--fine);padding-top:15px}\n  & .formblock>p{font-size:12px;color:var(--hint)}\n  & .amount{position:relative}\n  & .amount input{padding-right:48px}\n  & .amount small{position:absolute;right:12px;top:8px;pointer-events:none}\n  & .compose{background:var(--inset);border:1px solid var(--line);border-radius:10px;overflow:hidden}\n  & .compose textarea{border:0;background:transparent;box-shadow:none;min-height:61px}\n  & .compose .row{padding:6px 9px 9px 11px}\n  & .compose:focus-within{border-color:var(--ring)}\n  & .flag{background:var(--inset);color:var(--sub);font-size:12px;line-height:1.6;display:inline-flex;gap:6px;align-items:center;padding:3px 9px;border-radius:20px;font-weight:500}\n  & .green{color:var(--positive);background:var(--mint)}\n  & .amber{color:var(--gold);background:var(--sand)}\n  & .warn{color:var(--red)}\n  & .empty,& .splash{text-align:center;padding:20px 13px;border-radius:10px;background:var(--inset);font-size:13px;color:var(--sub)}\n  & .splash{display:grid;justify-items:center;gap:12px;padding:36px 14px}\n  & details{color:var(--sub);font-size:13px;min-width:0}\n  & details>*+*{margin-top:10px}\n  & summary{cursor:pointer;display:flex;gap:8px;align-items:center;padding:8px 0;list-style:none;font-weight:550}\n  & summary::-webkit-details-marker{display:none}\n  & summary::before{content:"";width:6px;height:6px;margin:0 4px 0 2px;border:solid currentColor;border-width:0 1.6px 1.6px 0;transform:rotate(-45deg);transition:transform .17s}\n  & details[open]>summary::before{transform:rotate(45deg)}\n  & summary:hover{color:var(--brand)}\n  & pre,& blockquote{padding:13px 15px;border:1px solid var(--fine);border-radius:9px;background:var(--inset);white-space:pre-wrap;overflow-wrap:anywhere;max-height:285px;overflow:auto;user-select:text;color:var(--sub);font:12px/1.75 Consolas,monospace}\n  & pre.report,& blockquote{font:inherit;font-size:13px;line-height:1.8;margin-top:10px}\n  & pre.report{max-height:430px}\n  & .segment{display:flex;gap:4px;justify-self:start;padding:4px;border-radius:11px;background:var(--inset);border:1px solid var(--line)}\n  & .segment button{padding:7px 16px;color:var(--sub);border-radius:8px}\n  & .segment button[aria-pressed=true]{background:var(--surface);color:var(--brand);font-weight:600;box-shadow:0 1px 5px #00132512}\n  & .entry{border-top:1px solid var(--fine);padding:14px 0 3px;content-visibility:auto;contain-intrinsic-size:auto 92px}\n  & .prose{margin:8px 0;user-select:text;white-space:pre-wrap;line-height:1.75}\n  & blockquote{border-left:3px solid var(--brand)}\n}\n@keyframes blIn{from{opacity:.55;transform:translateY(3px)}to{opacity:1;transform:none}}\n@keyframes blSpin{to{transform:rotate(360deg)}}\n@container studio (min-width: 765px){\n  .bl-studio .deskgrid{grid-template-columns:minmax(0,1.13fr) minmax(0,1fr)}\n  .bl-studio .deskgrid .box{min-height:100%}\n}\n@container studio (max-width: 620px){\n  .bl-studio {\n    & nav{grid-template-columns:repeat(3,minmax(0,1fr))}\n    & nav button{min-height:33px}\n    & .mast{padding:16px;gap:12px}\n    & .summary button{padding:13px}\n    & .summary span{gap:4px}\n    & .summary b{font-size:22px}\n    & .box{padding:15px}\n    & .summary button>svg{display:none}\n    & .deskgrid>div{scroll-margin-top:112px}\n  }\n}\n@container studio (min-width: 476px) and (max-width: 764px){\n  .bl-studio {\n    & .mast{min-height:70px;padding:11px 16px;gap:11px;border-radius:13px}\n    & .mast h2{font-size:18px;margin-bottom:1px}\n    & .brand{width:39px;height:39px;border-radius:12px}\n    & .refresh{gap:1px}\n    & .refresh .btn{min-height:29px;padding:4px 9px}\n    & .dock{margin:9px 0 12px}\n    & nav{grid-template-columns:repeat(6,auto);padding:4px;gap:2px}\n    & nav button{min-height:33px;padding:5px 3px;font-size:13px}\n    & .summary button{padding:10px 12px;gap:2px}\n    & .summary b{font-size:21px}\n    & .page,& .deskgrid{gap:12px}\n    & .box{padding:14px 16px;gap:10px}\n    & .roomline{padding:3px 0}\n  }\n}\n@container studio (min-width: 476px) and (max-width: 620px){\n  .bl-studio {\n    & nav{grid-template-columns:repeat(6,auto)}\n    & nav svg{display:none}\n    & nav button{font-size:12px;gap:3px}\n    & .mast{min-height:70px;padding:11px 15px;gap:11px}\n    & .summary button{padding:9px 11px;gap:2px}\n    & .summary span svg{display:none}\n  }\n}\n@container studio (max-width: 475px){\n  .bl-studio {\n    & .brand{display:none}\n    & .mast{padding:13px 15px;gap:6px;min-height:86px}\n    & .mast h2{font-size:18px}\n    & .summary{grid-template-columns:repeat(2,minmax(0,1fr))}\n    & .summary button{flex-direction:row;justify-content:space-between;align-items:center;gap:4px;padding:11px 14px}\n    & .summary button:nth-child(3):before{content:none}\n    & .summary button:nth-child(n+3){border-top:1px solid var(--fine)}\n    & .summary b{font-size:19px}\n    & .pair,& .options{gap:10px}\n    & .box{gap:11px;padding:14px}\n    & .deskgrid,& .page{gap:12px}\n    & .roomicon{display:none}\n    & nav button{font-size:12px;gap:4px}\n    & .facts{column-gap:9px}\n    & .facts button{font-size:11px}\n    & .row>input,& .row>select{flex-basis:120px}\n    & .line{gap:8px}\n  }\n}\n@container studio (max-width: 355px){\n  .bl-studio {\n    & .pair,& .options{grid-template-columns:minmax(0,1fr)}\n    & nav svg,& .summary svg,& .refresh small{display:none}\n    & .summary button{padding:9px}\n    & .segment button{padding:6px 9px}\n    & .btn{padding-inline:9px}\n    & .boxhead{flex-wrap:wrap}\n    & .row>input,& .row>select{flex-basis:100%;width:100%}\n  }\n}\n@media (prefers-reduced-motion:reduce){\n  .bl-studio *,.bl-studio *::before{animation:none!important;transition:none!important}\n}\n';
    const paths = {
      radio: "M9 8a5 5 0 0 0 0 8m6-8a5 5 0 0 1 0 8M6 4a10 10 0 0 0 0 16M18 4a10 10 0 0 1 0 16M12 10a2 2 0 1 0 .01 4 2 2 0 1 0-.01-4",
      home: "M3 4h7v7H3zM14 4h7v4h-7zM3 15h7v5H3zM14 12h7v8h-7z",
      rooms: "M3 5h18v14H3zM7 9h2m-2 5h2m4-5h4m-4 5h4",
      wave: "M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4",
      chat: "M20 15a3 3 0 0 1-3 3H9l-5 3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3zM8 9h8m-8 4h5",
      book: "M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14",
      settings: "M4 7h4m4 0h8M4 17h9m4 0h3M8 4v6h4V4zm5 10v6h4v-6z",
      reload: "M20 10a8 8 0 1 0-.6 6M20 4v6h-6",
      chevron: "m9 6 6 6-6 6",
      down: "m6 9 6 6 6-6",
      close: "m6 6 12 12M6 18 18 6",
      video: "M3 5h13v14H3zM16 10l5-3v10l-5-3z",
      check: "m5 12 4 4L19 6",
      send: "m3 4 18 8-18 8 3-8-3-8zM6 12h9",
      time: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l4 2",
      mic: "M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-3 0h6",
      shield: "M12 2 4 5v6q0 7 8 11 8-4 8-11V5zM8 12l3 3 5-6",
      note: "M5 3h10l4 4v14H5zM9 11h6m-6 4h5M14 3v5h5",
      alert: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v6m0 3v.1",
      link: "M9 15l6-6m-5-2 2-2a5 5 0 0 1 7 7l-2 2m-3 3-2 2a5 5 0 0 1-7-7l2-2",
      plus: "M12 5v14M5 12h14",
      terminal: "M4 6l6 6-6 6m9-1h7"
    };
    function Icon({ name, size = 17 }) {
      return /* @__PURE__ */ React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: paths[name] }));
    }
    function Btn({ children, icon, tone = "", ...props }) {
      return /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn " + tone, ...props }, icon && /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 15 }), children);
    }
    function Switch({ label, on, change, disabled }) {
      return /* @__PURE__ */ React.createElement("button", { type: "button", role: "switch", className: "sw", "aria-label": label, "aria-checked": !!on, onClick: () => change(!on), disabled }, /* @__PURE__ */ React.createElement("i", null));
    }
    function Box({ title, icon, action, children }) {
      return /* @__PURE__ */ React.createElement("section", { className: "box" }, /* @__PURE__ */ React.createElement("div", { className: "boxhead" }, /* @__PURE__ */ React.createElement(Icon, { name: icon }), /* @__PURE__ */ React.createElement("h3", null, title), action), children);
    }
    function Line({ title, hint, children }) {
      return /* @__PURE__ */ React.createElement("div", { className: "line" }, /* @__PURE__ */ React.createElement("div", { className: "grow" }, /* @__PURE__ */ React.createElement("strong", null, title), hint && /* @__PURE__ */ React.createElement("p", null, hint)), children);
    }
    function Flag({ children, tone = "" }) {
      return /* @__PURE__ */ React.createElement("span", { className: "flag " + tone }, children);
    }
    function Empty({ children }) {
      return /* @__PURE__ */ React.createElement("div", { className: "empty" }, children);
    }
    const nav = [["desk", "home", "工作台"], ["rooms", "rooms", "房间管理"], ["media", "wave", "视听"], ["chat", "chat", "自动陪聊"], ["archive", "book", "记忆与战报"], ["system", "settings", "设置"]];
    const time = (t) => t && !Number.isNaN(+new Date(t)) ? new Date(t).toLocaleTimeString("zh-CN", { hour12: false }) : "";
    const joinRooms = (...lists) => [...new Set(lists.flat().map(String).filter(Boolean))];
    const roomKey = (r) => encodeURIComponent(r.trim());
    const queryRoom = (name, room) => name + "?room_id=" + roomKey(room);
    async function api(path, body) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), path === "asr" ? 215e3 : path === "audio" ? 8e4 : 4e4);
      try {
        const res = await fetch("/dsh-bili-live/" + path, {
          signal: ctrl.signal,
          cache: "no-store",
          credentials: "same-origin",
          ...body === void 0 ? { headers: { accept: "application/json" } } : { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }
        });
        const data = await res.json().catch(() => null);
        if (!res.ok || !data || data.ok === false) return { ...data, ok: false, error: data?.error || data?.message || data?.hint || "HTTP " + res.status };
        return data;
      } catch (e) {
        return { ok: false, error: e.name === "AbortError" ? "请求超时，请刷新确认结果。" : "无法连接 DSH，请检查插件状态。" };
      } finally {
        clearTimeout(timer);
      }
    }
    function Panel() {
      const [tab, setTab] = useState("desk"), [archive, setArchive] = useState("memory");
      const [st, setSt] = useState(null), [error, setError] = useState(""), [stamp, setStamp] = useState(0);
      const [py, setPy] = useState(null), [models, setModels] = useState(null);
      const [working, mark] = useState(""), lock = useRef(false);
      const [notice, tell] = useState(null), [refreshing, setRefreshing] = useState(false);
      const [edit, setEdit] = useState({}), [text, setText] = useState("");
      const [memRoom, chooseMem] = useState(""), [repRoom, chooseRep] = useState("");
      const [mem, setMem] = useState(null), [quotes, setQuotes] = useState({}), [confirm, ask] = useState("");
      const [reports, setReports] = useState(null), [report, setReport] = useState(null), [probe, setProbe] = useState("");
      const root = useRef(), generation = useRef(0), pyGen = useRef(0), repGen = useRef(0), memGen = useRef(0);
      const [dark, setDark] = useState(false);
      const [tick, setTick] = useState(Date.now);
      const modify = (key, value) => setEdit((prev) => ({ ...prev, [key]: value }));
      const discard = (...keys) => setEdit((prev) => {
        const v = { ...prev };
        for (const k of keys) delete v[k];
        return v;
      });
      const fail = (message) => tell({ message, bad: true });
      const load = useCallback(async () => {
        const token = ++generation.current;
        setRefreshing(true);
        const data = await api("state?quick=1");
        if (token !== generation.current) return;
        setRefreshing(false);
        if (!data.ok) {
          setError(data.error || "状态读取失败");
          return false;
        }
        setError("");
        setSt(data);
        setStamp(Date.now());
        setTick(Date.now());
        return true;
      }, []);
      const checkPython = useCallback(async (force = false) => {
        const token = ++pyGen.current;
        setPy(null);
        const d = await api("doctor", force ? {} : void 0);
        if (token === pyGen.current) setPy(d);
        return d;
      }, []);
      useEffect(() => {
        const start = setTimeout(() => {
          void load();
          void checkPython();
        }, 0);
        return () => {
          clearTimeout(start);
          generation.current++;
          pyGen.current++;
        };
      }, [load, checkPython]);
      useEffect(() => {
        const parent = root.current?.parentElement;
        if (!parent) return;
        const check = () => {
          const rgb = getComputedStyle(parent).color.match(/\d+/g)?.slice(0, 3).map(Number);
          setDark(rgb?.length === 3 ? rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11 > 145 : matchMedia("(prefers-color-scheme:dark)").matches);
        };
        check();
        const observer = new MutationObserver(check);
        for (let el = parent; el; el = el.parentElement) observer.observe(el, { attributes: true, attributeFilter: ["class", "style", "data-theme", "data-mode"] });
        const pref = matchMedia("(prefers-color-scheme:dark)");
        pref.addEventListener("change", check);
        return () => {
          observer.disconnect();
          pref.removeEventListener("change", check);
        };
      }, []);
      useEffect(() => {
        if (!notice || notice.bad) return;
        const t = setTimeout(() => tell(null), 4e3);
        return () => clearTimeout(t);
      }, [notice]);
      useEffect(() => {
        if (tab !== "chat" || models) return;
        let active = true;
        api("models").then((data) => {
          if (active) setModels(data);
        });
        return () => {
          active = false;
        };
      }, [tab, models]);
      useEffect(() => {
        if (tab !== "desk" || !st?.story?.drafts?.some((d) => d.cooldown > 0)) return;
        const end = stamp + 1e3 * Math.max(...st.story.drafts.map((d) => Number(d.cooldown) || 0));
        setTick(Date.now());
        const timer = setInterval(() => {
          setTick(Date.now());
          if (Date.now() >= end) clearInterval(timer);
        }, 1e3);
        return () => clearInterval(timer);
      }, [tab, stamp, st]);
      const resetMem = (room) => {
        ++memGen.current;
        chooseMem(room);
        setMem(null);
        setQuotes({});
        ask("");
        setText("");
      };
      const resetRep = (room) => {
        ++repGen.current;
        chooseRep(room);
        setReports(null);
        setReport(null);
      };
      useEffect(() => {
        if (tab !== "archive" || archive !== "memory" || !st) return;
        const id = memRoom || String(st.story?.memory?.rooms?.[0]?.room || Object.keys(st.allow?.rooms || {})[0] || "");
        if (id !== memRoom) {
          resetMem(id);
          return;
        }
        if (!id) return;
        const gen = ++memGen.current;
        api(queryRoom("memory", id)).then((data) => {
          if (memGen.current !== gen) return;
          setMem(data);
        });
        return () => {
          memGen.current++;
        };
      }, [tab, archive, memRoom, st]);
      async function transact(label, task) {
        if (lock.current) return;
        lock.current = true;
        mark(label);
        tell(null);
        try {
          const data = await task();
          if (!data || data.ok === false) {
            fail(data?.error || "操作失败");
            return;
          }
          tell({ message: data.feedback || label + "完成" });
          return data;
        } catch (e) {
          fail(e?.message || "操作失败");
        } finally {
          mark("");
          lock.current = false;
        }
      }
      const run = (label, path, body, after) => transact(label, async () => {
        const data = await api(path, body);
        if (data.ok === false) return data;
        const feedback = after?.(data);
        if (path === "config" && data.config) setSt((old) => ({ ...old, config: data.config }));
        if (path === "autochat" && data.autoChat) setSt((old) => ({ ...old, config: { ...old.config, autoChat: data.autoChat } }));
        await load();
        return { ok: true, feedback: typeof feedback === "string" ? feedback : void 0 };
      });
      const save = (patch, keys = []) => run("保存设置", "config", patch, () => {
        discard(...keys);
        if ("pythonPath" in patch) void checkPython();
        return "设置已保存";
      });
      const saveChat = (patch, keys = []) => run("保存陪聊设置", "autochat", patch, () => {
        discard(...keys);
        return "陪聊设置已保存";
      });
      const go = (id, sub) => {
        if (sub) setArchive(sub);
        if (tab !== id) {
          setTab(id);
          ask("");
          setText("");
          setQuotes({});
        }
        const top = root.current?.getBoundingClientRect().top;
        if (top < 0) root.current.scrollIntoView({ block: "start" });
      };
      const theme = "bl-studio" + (dark ? " night" : "");
      if (!st) return /* @__PURE__ */ React.createElement("div", { ref: root, className: theme }, /* @__PURE__ */ React.createElement("div", { className: "splash", role: "status" }, /* @__PURE__ */ React.createElement(Icon, { name: error ? "alert" : "radio", size: 26 }), /* @__PURE__ */ React.createElement("strong", null, error || "正在读取直播间状态…"), error && /* @__PURE__ */ React.createElement(Btn, { onClick: () => {
        void load();
        void checkPython();
      }, disabled: refreshing, icon: "reload" }, "重新加载")));
      const cfg = st.config || {}, A = cfg.autoChat || {}, O = cfg.openLive || {}, V = cfg.visual || {}, R = cfg.report || {}, AU = cfg.audio || {};
      const rooms = st.allow?.rooms || {}, ids = Object.keys(rooms), requests = st.requests || [], watchers = st.watching || [], audio = st.audio || [];
      const live = watchers.filter((w) => w.alive), idle = watchers.filter((w) => !w.alive), listening = audio.filter((a) => a.alive);
      const drafts = st.story?.drafts || [], presence = st.story?.openLive?.rooms || [], history = st.story?.memory?.rooms || [];
      const send = st.send || {}, blocked = !cfg.sendEnabled, memoryOn = cfg.memory?.enabled !== false;
      const pending = !!working || refreshing;
      const field = (k, fallback = "") => ({ value: edit[k] ?? fallback, onChange: (e) => modify(k, e.target.value) });
      const val = (k, fallback = "") => String(edit[k] ?? fallback).trim();
      const roomIds = joinRooms(ids, watchers.map((w) => w.room_id), history.map((m) => m.room));
      const roomInput = (key, label, options = {}) => /* @__PURE__ */ React.createElement("input", { "aria-label": label, list: "bl-room-suggestions", placeholder: "房间号、昵称或 UID", ...field(key), ...options });
      const switcher = (label, on, change, extra = false) => /* @__PURE__ */ React.createElement(Switch, { label, on, change, disabled: pending || extra });
      const name = (id) => rooms[id]?.anchor || watchers.find((w) => String(w.room_id) === String(id))?.anchor || "房间 " + id;
      const sendGate = () => /* @__PURE__ */ React.createElement(Line, { title: "允许发弹幕", hint: blocked ? "手动发送和自动陪聊都已暂停，仍可监听。" : "手动和自动发送均受房间授权及 60 秒冷却限制。" }, switcher("允许发弹幕", !blocked, (on) => save({ sendEnabled: on })));
      function watchLine(w) {
        const id = String(w.room_id);
        return /* @__PURE__ */ React.createElement("div", { className: "roomline", key: id }, /* @__PURE__ */ React.createElement("div", { className: "roomicon " + (w.alive ? "on" : "") }, /* @__PURE__ */ React.createElement(Icon, { name: "radio", size: 20 })), /* @__PURE__ */ React.createElement("div", { className: "grow" }, /* @__PURE__ */ React.createElement("div", { className: "inline" }, /* @__PURE__ */ React.createElement("strong", null, w.anchor || name(id)), (w.anchor || name(id) !== "房间 " + id) && /* @__PURE__ */ React.createElement("span", { className: "mono" }, "#", id)), /* @__PURE__ */ React.createElement("p", null, w.alive ? "监听中" : "已停止", " · 收到 ", w.danmaku_count || 0, " 条 · 发出 ", w.sent_count || 0, " 条 · 唤醒 ", w.wake_count || 0, " 次")), switcher("监听房间 " + id, w.alive, (on) => run(on ? "开始监听" : "停止监听", "watch", on ? { action: "start", room_id: id, webhook: "" } : { action: "stop", room_id: id })));
      }
      function desk() {
        const picks = [
          ["rooms", "授权房间", ids.length, "rooms"],
          ["radio", "监听中", live.length, "desk"],
          ["mic", "转写中", listening.length, "media"],
          ["send", "今日发送记录", send.total || 0, "desk"]
        ];
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "summary" }, picks.map(([icon, label, count, dest], i) => /* @__PURE__ */ React.createElement("button", { type: "button", key: label, onClick: () => dest !== "desk" ? go(dest) : root.current.querySelector(i === 1 ? "#bl-watch" : "#bl-send")?.scrollIntoView({ block: "nearest" }) }, /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 16 }), label), /* @__PURE__ */ React.createElement("b", null, count), /* @__PURE__ */ React.createElement(Icon, { name: "chevron", size: 14 })))), requests.length > 0 && /* @__PURE__ */ React.createElement("button", { type: "button", className: "inbox", onClick: () => go("rooms") }, /* @__PURE__ */ React.createElement(Icon, { name: "shield" }), /* @__PURE__ */ React.createElement("strong", null, requests.length, " 条房间申请待处理"), /* @__PURE__ */ React.createElement("span", null, "查看申请"), /* @__PURE__ */ React.createElement(Icon, { name: "chevron" })), drafts.map(({ room, draft, cooldown }) => {
          const key = "draft-" + room, value = edit[key] ?? draft.text ?? "";
          const wait = Math.max(0, Math.ceil((stamp + Number(cooldown || 0) * 1e3 - tick) / 1e3));
          return /* @__PURE__ */ React.createElement(Box, { key, title: "开场草稿 · " + name(room), icon: "note", action: /* @__PURE__ */ React.createElement(Btn, { disabled: pending, onClick: () => run("忽略草稿", "draft", { action: "ignore", room_id: room }, () => discard(key)) }, "忽略") }, /* @__PURE__ */ React.createElement("p", null, draft.status === "failed" ? "生成失败，" + (draft.error || "可以手动填写") : "请先审阅草稿，确认后才会发送。"), /* @__PURE__ */ React.createElement("textarea", { "aria-label": "开场草稿 " + room, rows: 2, maxLength: 60, placeholder: "写一句开场白，发送上限 40 字", ...field(key, draft.text || "") }), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("small", null, Array.from(value.trim()).length, "/40 · 发送间隔 60 秒"), /* @__PURE__ */ React.createElement("span", { className: "spacer" }), /* @__PURE__ */ React.createElement(Btn, { disabled: pending || wait > 0, onClick: () => run("重新生成", "draft", { action: "gen", room_id: room }, () => discard(key)) }, "重新生成"), /* @__PURE__ */ React.createElement(Btn, { tone: "primary", disabled: pending || blocked || wait > 0 || !value.trim() || Array.from(value.trim()).length > 40, onClick: () => run("发送开场", "draft", { action: "send", room_id: room, text: value.trim() }, () => discard(key)) }, wait ? "冷却 " + wait + " 秒" : blocked ? "发送已关闭" : "发送开场")));
        }), /* @__PURE__ */ React.createElement("div", { className: "deskgrid" }, /* @__PURE__ */ React.createElement("div", { id: "bl-watch" }, /* @__PURE__ */ React.createElement(Box, { title: "弹幕监听", icon: "radio", action: /* @__PURE__ */ React.createElement(Btn, { tone: "link", icon: "rooms", onClick: () => go("rooms") }, "管理房间") }, live.length ? live.map(watchLine) : /* @__PURE__ */ React.createElement(Empty, null, ids.length ? "暂无监听中的房间，从已授权房间开始。" : "尚未授权房间，请先在「房间管理」中放行。"), !!idle.length && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "已停止的房间 ", /* @__PURE__ */ React.createElement("span", { className: "count" }, idle.length)), idle.map(watchLine)), /* @__PURE__ */ React.createElement("div", { className: "formblock" }, /* @__PURE__ */ React.createElement("label", null, "开始监听"), /* @__PURE__ */ React.createElement("div", { className: "row" }, roomInput("watch", "监听房间"), /* @__PURE__ */ React.createElement(Btn, { tone: "primary", icon: "radio", disabled: pending || !val("watch"), onClick: () => run("启动监听", "watch", { action: "start", room_id: val("watch"), webhook: val("hook") }) }, "开始监听")), /* @__PURE__ */ React.createElement("select", { "aria-label": "唤醒地址", ...field("hook") }, /* @__PURE__ */ React.createElement("option", { value: "" }, "只记录弹幕，不发送唤醒通知"), (cfg.webhookAllowlist || []).map((u) => /* @__PURE__ */ React.createElement("option", { key: u }, u))), /* @__PURE__ */ React.createElement("p", null, "唤醒地址可在「设置」中管理。监听本身不会发送弹幕。")))), /* @__PURE__ */ React.createElement("div", { id: "bl-send" }, /* @__PURE__ */ React.createElement(Box, { title: "发送弹幕", icon: "send", action: /* @__PURE__ */ React.createElement(Flag, { tone: blocked ? "" : "green" }, blocked ? "只读" : "允许发送") }, sendGate(), /* @__PURE__ */ React.createElement("div", { className: "formblock" }, /* @__PURE__ */ React.createElement("label", null, "目标房间"), roomInput("sendRoom", "发送房间"), /* @__PURE__ */ React.createElement("div", { className: "compose" }, /* @__PURE__ */ React.createElement("textarea", { "aria-label": "弹幕内容", rows: 2, placeholder: "写一条弹幕…", ...field("message") }), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("small", { className: Array.from(val("message")).length > 40 ? "warn" : "" }, Array.from(val("message")).length, " / 40"), /* @__PURE__ */ React.createElement("span", { className: "spacer" }), /* @__PURE__ */ React.createElement(
          Btn,
          {
            tone: "primary",
            icon: "send",
            disabled: pending || blocked || !val("sendRoom") || !val("message") || Array.from(val("message")).length > 40,
            onClick: () => run("发送弹幕", "send", { room_id: val("sendRoom"), text: val("message") }, () => discard("message"))
          },
          "发送"
        )))), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "最近发送 ", /* @__PURE__ */ React.createElement("span", { className: "count" }, send.recent?.length || 0)), /* @__PURE__ */ React.createElement("p", null, "今日记录 ", send.total || 0, " 条 ", Object.entries(send.by_result || {}).map(([k, v]) => " · " + k + " " + v)), send.recent?.length ? send.recent.map((s, i) => /* @__PURE__ */ React.createElement(Line, { key: i, title: s.text, hint: [s.ts, s.result].filter(Boolean).join(" · ") })) : /* @__PURE__ */ React.createElement(Empty, null, "还没有发送记录"))))));
      }
      function manage() {
        const interval = Number(edit.interval ?? O.intervalSec ?? 300);
        const invalid = interval < 60 || interval > 1800 || !Number.isInteger(interval);
        return /* @__PURE__ */ React.createElement(React.Fragment, null, !!requests.length && /* @__PURE__ */ React.createElement(Box, { title: "待批申请", icon: "shield", action: /* @__PURE__ */ React.createElement(Flag, { tone: "amber" }, requests.length, " 条") }, requests.map((r, i) => /* @__PURE__ */ React.createElement(Line, { key: i, title: (r.anchor ? r.anchor + " · " : "") + "房间 " + r.room_id, hint: r.reason }, /* @__PURE__ */ React.createElement(Btn, { disabled: pending, onClick: () => run("忽略申请", "request", { room_id: r.room_id, action: "dismiss" }) }, "忽略"), /* @__PURE__ */ React.createElement(Btn, { tone: "primary", disabled: pending, onClick: () => run("放行房间", "request", { room_id: r.room_id, action: "approve" }) }, "放行本场")))), /* @__PURE__ */ React.createElement(Box, { icon: "rooms", title: "房间授权", action: /* @__PURE__ */ React.createElement(Flag, null, ids.length, " 个已放行") }, /* @__PURE__ */ React.createElement("p", null, "只有你能批准申请。新授权仅限本场直播，检测到下播后会收回。"), /* @__PURE__ */ React.createElement("div", { className: "row" }, roomInput("allow", "手动放行"), /* @__PURE__ */ React.createElement(Btn, { tone: "primary", icon: "plus", disabled: pending || !val("allow"), onClick: () => run("放行房间", "request", { room_id: val("allow"), action: "approve" }, () => discard("allow")) }, "放行本场")), ids.length ? ids.map((id) => /* @__PURE__ */ React.createElement(Line, { key: id, title: name(id), hint: "#" + id + (rooms[id]?.until_offline ? " · 仅本场" : "") }, confirm === "revoke" + id ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Btn, { onClick: () => ask("") }, "取消"), /* @__PURE__ */ React.createElement(Btn, { tone: "danger", disabled: pending, onClick: () => run("收回授权", "allow", { room_id: id, action: "remove" }, () => ask("")) }, "确认收回")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Btn, { onClick: () => {
          modify("watch", id);
          go("desk");
        } }, "去监听"), /* @__PURE__ */ React.createElement(Btn, { tone: "danger", onClick: () => ask("revoke" + id) }, "收回")))) : /* @__PURE__ */ React.createElement(Empty, null, "暂无授权房间"), !requests.length && /* @__PURE__ */ React.createElement("p", null, "没有待处理的申请。")), /* @__PURE__ */ React.createElement(Box, { title: "开播与下播检测", icon: "time" }, /* @__PURE__ */ React.createElement(Line, { title: "自动检查开播状态", hint: "仅检查已授权房间。开播时准备草稿，下播后生成战报。" }, switcher("自动检查开播状态", O.enabled, (on) => run("更新检测设置", "openlive", { enabled: on }))), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("label", { htmlFor: "bl-cycle" }, "查询间隔"), /* @__PURE__ */ React.createElement("input", { id: "bl-cycle", type: "number", min: 60, max: 1800, ...field("interval", O.intervalSec ?? 300) }), /* @__PURE__ */ React.createElement("small", null, "秒 · 60–1800"), /* @__PURE__ */ React.createElement(Btn, { disabled: pending || invalid, onClick: () => run("保存间隔", "openlive", { enabled: !!O.enabled, intervalSec: interval }, () => discard("interval")) }, "保存间隔")), /* @__PURE__ */ React.createElement("div", { className: "row" }, roomInput("check", "检查房间", { placeholder: "房间号", inputMode: "numeric" }), /* @__PURE__ */ React.createElement(Btn, { disabled: pending || !val("check"), onClick: () => run("检查开播", "live-check", { room_id: val("check") }, (r) => "房间 " + r.room + (r.live ? " 正在直播" : " 当前未开播")) }, "立即检查")), presence.some((r) => r.presence) ? presence.filter((r) => r.presence).map(({ room, presence: p }) => /* @__PURE__ */ React.createElement(Line, { key: room, title: p.anchor || name(room), hint: "#" + room + " · " + (p.checked_at ? "检查于 " + time(p.checked_at) : "未检查") }, /* @__PURE__ */ React.createElement(Flag, { tone: p.live ? "green" : "" }, p.live ? "直播中" : "未开播"))) : /* @__PURE__ */ React.createElement("p", null, "尚未检查过直播状态。")));
      }
      function media() {
        const quality = edit.quality ?? AU.quality ?? "low";
        const start = (id) => run("开始转写", "audio", { action: "start", room_id: id, quality, model: edit.model || AU.model || "small", device: edit.device || AU.device || "auto", ...val("asr") ? { asrPython: val("asr") } : {} });
        const recent = listening[0] || audio[0];
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Box, { title: "语音转写", icon: "mic", action: /* @__PURE__ */ React.createElement(Flag, { tone: listening.length ? "green" : "" }, listening.length, " 个房间转写中") }, /* @__PURE__ */ React.createElement("p", null, "每 ", AU.window || 15, " 秒识别一次，保留最近 ", AU.keep || 300, " 秒文字，供陪聊参考。转写不会发送弹幕。"), listening.map(audioLine), audio.some((a) => !a.alive) && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "已停止转写 ", /* @__PURE__ */ React.createElement("span", { className: "count" }, audio.length - listening.length)), audio.filter((a) => !a.alive).map(audioLine)), /* @__PURE__ */ React.createElement("div", { className: "formblock" }, /* @__PURE__ */ React.createElement("div", { className: "options", role: "group", "aria-label": "转写质量" }, [["low", "低占用", "CPU · small"], ["high", "高质量", "优先 GPU · large-v3-turbo"]].map(([key, label, hint]) => /* @__PURE__ */ React.createElement("button", { key, type: "button", "aria-pressed": quality === key, onClick: () => modify("quality", key) }, /* @__PURE__ */ React.createElement("strong", null, label), /* @__PURE__ */ React.createElement("small", null, hint), quality === key && /* @__PURE__ */ React.createElement(Icon, { name: "check" })))), /* @__PURE__ */ React.createElement("div", { className: "row" }, roomInput("audio", "转写房间"), /* @__PURE__ */ React.createElement(Btn, { tone: "primary", icon: "mic", disabled: pending || !val("audio"), onClick: () => start(val("audio")) }, "开始转写"))), /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "模型、设备与转写自检"), /* @__PURE__ */ React.createElement("div", { className: "pair" }, /* @__PURE__ */ React.createElement("label", null, "识别模型", /* @__PURE__ */ React.createElement("select", { "aria-label": "识别模型", disabled: quality === "low", ...field("model", AU.model || "small") }, ["tiny", "base", "small", "medium", "large-v3-turbo"].map((m) => /* @__PURE__ */ React.createElement("option", { key: m }, m)))), /* @__PURE__ */ React.createElement("label", null, "设备", /* @__PURE__ */ React.createElement("select", { "aria-label": "设备", disabled: quality === "low", ...field("device", AU.device || "auto") }, /* @__PURE__ */ React.createElement("option", { value: "auto" }, "自动选择"), /* @__PURE__ */ React.createElement("option", { value: "cpu" }, "CPU"), /* @__PURE__ */ React.createElement("option", { value: "cuda" }, "CUDA")))), /* @__PURE__ */ React.createElement("p", null, "质量预设优先于模型与设备偏好。低占用模式固定使用 CPU。"), /* @__PURE__ */ React.createElement("label", null, "转写解释器", /* @__PURE__ */ React.createElement("input", { placeholder: "留空沿用当前解释器", ...field("asr") })), /* @__PURE__ */ React.createElement("p", null, "当前使用 ", AU.asrPython || "插件默认 Python", "。仅允许本地已信任的解释器。"), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Btn, { disabled: pending, onClick: () => transact("转写自检", async () => {
          const res = await api("asr"), p = res.probe || {};
          const description = [p.recommend && "推荐 " + p.recommend, p.gpu?.error, p.error, p.advice].filter(Boolean).join(" · ");
          setProbe(description || res.error || "检测结束");
          return p.ok === false ? { ok: false, error: description || "转写自检失败" } : res;
        }) }, "转写自检"), /* @__PURE__ */ React.createElement("small", null, "测试会调用 GPU，可能需要几分钟。")), probe && /* @__PURE__ */ React.createElement("pre", null, probe)), recent?.recent?.length > 0 && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "最近转写 · ", name(recent.room_id)), /* @__PURE__ */ React.createElement("pre", null, recent.recent.map((x) => [x.ts, x.text].filter(Boolean).join("  ")).join("\n")))), /* @__PURE__ */ React.createElement(Box, { title: "直播画面", icon: "video" }, /* @__PURE__ */ React.createElement(Line, { title: "让陪聊模型参考画面", hint: "每 " + (V.intervalSec || 2) + " 秒抽取一帧 640 × 360 画面，画面改变时再提交。与语音转写相互独立。" }, switcher("参考直播画面", V.enabled, (on) => save({ visual: { ...V, enabled: on } }))), /* @__PURE__ */ React.createElement("p", null, st.visual?.reason || "需要支持图片的模型与 ffmpeg。不可用时只参考弹幕与转写。"), (st.visual?.rooms || []).map((r) => /* @__PURE__ */ React.createElement(Line, { key: r.room_id, title: name(r.room_id), hint: r.available ? (r.frameCount || 0) + " 帧 · " + time(r.capturedAt) : r.reason || "等待画面" }, /* @__PURE__ */ React.createElement(Flag, { tone: r.available ? "green" : "" }, r.available ? "有画面" : "无画面"))), !st.visual?.rooms?.length && /* @__PURE__ */ React.createElement(Empty, null, "开始监听后可查看画面状态"), st.visual?.deps && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "画面依赖"), /* @__PURE__ */ React.createElement("p", null, "Pillow · ", st.visual.deps.pil ? st.visual.deps.pilVersion || "正常" : st.visual.deps.pilError || "未安装"), /* @__PURE__ */ React.createElement("p", null, "ffmpeg · ", st.visual.deps.ffmpegFound ? "" : "使用系统路径 ", st.visual.deps.ffmpeg))));
        function audioLine(a) {
          return /* @__PURE__ */ React.createElement("div", { key: a.room_id }, /* @__PURE__ */ React.createElement(Line, { title: name(a.room_id), hint: [a.alive ? "转写中" : "已停止", a.engine, a.device, (a.segments || 0) + " 段 / " + (a.chars || 0) + " 字", a.last_ok_at].filter(Boolean).join(" · ") }, switcher("转写房间 " + a.room_id, a.alive, (on) => on ? start(a.room_id) : run("停止转写", "audio", { action: "stop", room_id: a.room_id }))), a.device_error && /* @__PURE__ */ React.createElement("p", { className: "warn" }, "设备提示 · ", a.device_error), a.last_error && /* @__PURE__ */ React.createElement("p", { className: "warn" }, a.last_error));
        }
      }
      function chat() {
        const rhythm = [["tickSec", "检查间隔", "秒", 10, 600, 20], ["minGapSec", "最短发言间隔", "秒", 60, 7200, 240], ["perHour", "每小时上限", "条", 1, 60, 8], ["maxChars", "单条长度", "字", 10, 40, 40]];
        const values = Object.fromEntries(rhythm.map(([k, , , , , fallback]) => [k, Number(edit[k] ?? A[k] ?? fallback)]));
        const invalid = rhythm.some(([k, , , min, max]) => !Number.isInteger(values[k]) || values[k] < min || values[k] > max);
        const current = A.provider && A.model ? JSON.stringify([A.provider, A.model]) : "";
        const options = (models?.providers || []).flatMap((p) => (p.models || []).map((m) => ({ key: JSON.stringify([p.id, m.id]), label: (p.name || p.id) + " / " + (m.name || m.id) })));
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Box, { title: "自动陪聊", icon: "chat", action: /* @__PURE__ */ React.createElement(Flag, { tone: !A.enabled ? "" : blocked ? "amber" : "green" }, A.enabled ? blocked ? "发送暂停" : "已启用" : "未开启") }, /* @__PURE__ */ React.createElement(Line, { title: "启用自动陪聊", hint: "监听期间，模型会根据新弹幕、可用的转写和画面决定是否接话。" }, switcher("启用自动陪聊", A.enabled, (on) => saveChat({ enabled: on }))), sendGate(), /* @__PURE__ */ React.createElement("div", { className: "formblock" }, /* @__PURE__ */ React.createElement("label", null, "陪聊模型", /* @__PURE__ */ React.createElement("select", { "aria-label": "陪聊模型", disabled: pending || !models?.ok, value: current, onChange: (e) => {
          const [provider, model] = e.target.value ? JSON.parse(e.target.value) : ["", ""];
          void saveChat({ provider, model });
        } }, /* @__PURE__ */ React.createElement("option", { value: "" }, models ? "未选择模型" : "正在读取模型…"), current && !options.some((o) => o.key === current) && /* @__PURE__ */ React.createElement("option", { value: current }, A.provider, " / ", A.model, "（已保存）"), options.map((o) => /* @__PURE__ */ React.createElement("option", { key: o.key, value: o.key }, o.label)))), models && !options.length && /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("p", null, models.error || "当前没有可用模型。"), /* @__PURE__ */ React.createElement(Btn, { onClick: () => setModels(null) }, "重新读取")), /* @__PURE__ */ React.createElement("label", null, "房间昵称", /* @__PURE__ */ React.createElement("input", { "aria-label": "房间昵称", maxLength: 20, ...field("bot", cfg.botName || ""), placeholder: "用于识别弹幕中的点名", onBlur: () => {
          if (edit.bot !== void 0 && val("bot") !== cfg.botName) void save({ botName: val("bot") }, ["bot"]);
        } })), /* @__PURE__ */ React.createElement("label", null, "陪聊人设", /* @__PURE__ */ React.createElement("textarea", { "aria-label": "陪聊人设", rows: 3, maxLength: 400, ...field("persona", A.persona || ""), onBlur: () => {
          if (edit.persona !== void 0 && val("persona") !== A.persona) void saveChat({ persona: val("persona") }, ["persona"]);
        } })), /* @__PURE__ */ React.createElement("small", null, "昵称用于识别点名。昵称和人设在离开输入框后保存。"))), /* @__PURE__ */ React.createElement(Box, { title: "发言节奏", icon: "time" }, /* @__PURE__ */ React.createElement("div", { className: "pair" }, rhythm.map(([k, label, unit, min, max, fallback]) => /* @__PURE__ */ React.createElement("label", { key: k }, label, /* @__PURE__ */ React.createElement("div", { className: "amount" }, /* @__PURE__ */ React.createElement("input", { "aria-label": label, type: "number", min, max, ...field(k, A[k] ?? fallback) }), /* @__PURE__ */ React.createElement("small", null, unit)), /* @__PURE__ */ React.createElement("small", null, min, " – ", max, " ", unit)))), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Btn, { tone: "primary", disabled: pending || invalid, onClick: () => saveChat(values, Object.keys(values)) }, "保存节奏"), /* @__PURE__ */ React.createElement(Btn, { disabled: pending, onClick: () => run("触发陪聊检查", "autochat", { runNow: true }, () => A.enabled && !blocked ? "已提交陪聊检查" : "陪聊或发送未开启，本次不会发送") }, "立即检查一次")), /* @__PURE__ */ React.createElement("p", null, invalid ? "请在标注的范围内填写整数。" : "检查使用已保存的参数。开启陪聊和发送后，检查可能产生真实弹幕。"), st.auto?.lastError && /* @__PURE__ */ React.createElement("p", { className: "warn" }, "上次检查异常 · ", st.auto.lastError)));
      }
      function memory() {
        const roomsWithMem = joinRooms(history.map((m) => m.room), ids, memRoom ? [memRoom] : []);
        const rows = mem?.entries || [];
        const on = memoryOn && mem?.enabled;
        const remove = (action, id) => run(
          action === "clear" ? "清空记忆" : "删除记忆",
          "memory",
          { action, room_id: memRoom, ...action === "clear" ? { confirm_room: text.trim() } : { id } },
          () => {
            ask("");
            setText("");
            setQuotes({});
          }
        );
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Box, { title: "记忆设置", icon: "settings" }, /* @__PURE__ */ React.createElement(Line, { title: "自动记录记忆", hint: "关闭时停止所有房间的自动记录，保留旧记忆和手动记录能力。" }, switcher("记忆总开关", memoryOn, (on2) => run("更新记忆设置", "memory-config", { enabled: on2 })))), /* @__PURE__ */ React.createElement(Box, { title: "直播间记忆", icon: "book", action: /* @__PURE__ */ React.createElement(Flag, null, rows.length, " 条") }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("select", { "aria-label": "记忆房间", disabled: !roomsWithMem.length || pending, value: memRoom, onChange: (e) => resetMem(e.target.value) }, !roomsWithMem.length ? /* @__PURE__ */ React.createElement("option", { value: "" }, "暂无房间") : roomsWithMem.map((r) => /* @__PURE__ */ React.createElement("option", { key: r, value: r }, name(r), name(r) !== "房间 " + r ? " · " + r : ""))), mem?.ok && switcher("记录本房间记忆", on, (v) => run("更新房间记忆", "memory", { action: "toggle", room_id: memRoom, enabled: v }), !memoryOn), /* @__PURE__ */ React.createElement("small", null, !memoryOn ? "总开关已关闭" : !memRoom ? "" : !mem?.ok ? "" : on ? "本房间自动记录" : "本房间暂停记录")), /* @__PURE__ */ React.createElement("p", null, "按房间保存在本机。默认只显示摘要，展开时才读取原句。"), !memRoom ? /* @__PURE__ */ React.createElement(Empty, null, "授权房间或产生记忆后，可在这里查看。") : !mem ? /* @__PURE__ */ React.createElement(Empty, null, "读取中…") : !mem.ok ? /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("p", { className: "warn" }, mem.error || "读取失败"), /* @__PURE__ */ React.createElement(Btn, { onClick: load }, "重试")) : !rows.length ? /* @__PURE__ */ React.createElement(Empty, null, "这个房间还没有记忆。") : rows.map((e) => /* @__PURE__ */ React.createElement("article", { key: e.id, className: "entry" }, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Flag, null, { summary: "对话摘要", manual: "手动记录", report: "战报" }[e.source] || "记忆"), /* @__PURE__ */ React.createElement("small", null, e.created_at ? new Date(e.created_at).toLocaleString("zh-CN", { hour12: false }) : ""), /* @__PURE__ */ React.createElement("span", { className: "spacer" }), e.has_sentences ? /* @__PURE__ */ React.createElement(Btn, { tone: "link", disabled: pending, onClick: async () => {
          if (quotes[e.id]) {
            setQuotes((prev) => ({ ...prev, [e.id]: null }));
            return;
          }
          const current = memGen.current;
          const data = await api("memory", { action: "sentences", room_id: memRoom, id: e.id });
          if (current !== memGen.current) return;
          if (data.ok) setQuotes((prev) => ({ ...prev, [e.id]: data.sentences?.length ? data.sentences : [data.note || "未保存原句"] }));
          else fail(data.error);
        } }, quotes[e.id] ? "收起" : "看原句") : /* @__PURE__ */ React.createElement("small", null, "仅摘要"), /* @__PURE__ */ React.createElement(Btn, { tone: "link danger", disabled: pending, onClick: () => ask("del" + e.id) }, "删除")), /* @__PURE__ */ React.createElement("div", { className: "prose" }, e.summary), quotes[e.id] && /* @__PURE__ */ React.createElement("blockquote", null, quotes[e.id].map((s, i) => /* @__PURE__ */ React.createElement("div", { key: i }, s))), confirm === "del" + e.id && /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("strong", null, "确定删除这条记忆？"), /* @__PURE__ */ React.createElement(Btn, { onClick: () => ask("") }, "取消"), /* @__PURE__ */ React.createElement(Btn, { tone: "danger", disabled: pending, onClick: () => remove("delete", e.id) }, "确认删除")))), rows.length > 0 && (confirm !== "clear" ? /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Btn, { tone: "danger", disabled: pending, onClick: () => {
          ask("clear");
          setText("");
        } }, "清空本房间记忆"), /* @__PURE__ */ React.createElement("small", null, "弹幕日志和战报不受影响。")) : /* @__PURE__ */ React.createElement("div", { className: "formblock" }, /* @__PURE__ */ React.createElement("strong", { className: "warn" }, "将清空房间 ", memRoom, " 的全部记忆，无法撤销。"), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("input", { placeholder: "输入房间号确认", "aria-label": "清空确认", value: text, onChange: (e) => setText(e.target.value) }), /* @__PURE__ */ React.createElement(Btn, { onClick: () => {
          ask("");
          setText("");
        } }, "取消"), /* @__PURE__ */ React.createElement(Btn, { disabled: pending || !memRoom || text.trim() !== memRoom, tone: "danger", onClick: () => remove("clear") }, "确认清空"))))));
      }
      async function listReports(id) {
        const token = ++repGen.current;
        const data = await api(queryRoom("report", id));
        if (token === repGen.current) {
          if (data.ok) setReports(data.reports || []);
          else fail(data.error);
        }
      }
      function review() {
        const mode = R.notify || "settings", room = repRoom.trim(), valid = /^\d+$/.test(room);
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Box, { title: "下播战报", icon: "note" }, /* @__PURE__ */ React.createElement("p", null, "启用开播检测后，下播时会自动生成战报。弹幕不足或模型不可用时只统计时长与条数。"), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("input", { list: "bl-room-suggestions", inputMode: "numeric", placeholder: "房间号", "aria-label": "战报房间", value: repRoom, onChange: (e) => resetRep(e.target.value), disabled: pending }), /* @__PURE__ */ React.createElement(Btn, { disabled: !valid || pending, onClick: () => void listReports(room) }, "最近战报"), /* @__PURE__ */ React.createElement(Btn, { tone: "primary", disabled: !valid || pending, onClick: () => run("生成战报", "report", { room_id: room }, (r) => {
          void listReports(room);
          return "已生成战报 " + (r.file || "");
        }) }, "用本场记录生成")), /* @__PURE__ */ React.createElement("small", null, "保存在 $DSH_HOME/bili-live/logs/reports/房间号/日期.md"), reports?.length === 0 && /* @__PURE__ */ React.createElement(Empty, null, "暂无战报"), reports?.map((r) => /* @__PURE__ */ React.createElement(Line, { key: r.date, title: r.date }, /* @__PURE__ */ React.createElement(Btn, { onClick: async () => {
          const token = ++repGen.current;
          const data = await api(queryRoom("report", room) + "&name=" + encodeURIComponent(r.date + ".md"));
          if (token !== repGen.current) return;
          if (data.ok) setReport({ room, date: r.date, text: data.text });
          else fail(data.error);
        } }, "查看"))), report && /* @__PURE__ */ React.createElement("article", { className: "entry" }, /* @__PURE__ */ React.createElement(Line, { title: "房间 " + report.room + " · " + report.date }, /* @__PURE__ */ React.createElement(Btn, { onClick: () => setReport(null) }, "收起")), /* @__PURE__ */ React.createElement("pre", { className: "report" }, report.text), /* @__PURE__ */ React.createElement(Btn, { tone: "link", icon: "book", onClick: () => {
          resetMem(report.room);
          setArchive("memory");
        } }, "查看本房间记忆"))), /* @__PURE__ */ React.createElement(Box, { title: "战报通知", icon: "link" }, /* @__PURE__ */ React.createElement("select", { "aria-label": "通知方式", value: mode, disabled: pending, onChange: (e) => save({ report: { notify: e.target.value } }) }, /* @__PURE__ */ React.createElement("option", { value: "settings" }, "仅在设置页提示"), /* @__PURE__ */ React.createElement("option", { value: "qq" }, "QQ 私聊通知"), /* @__PURE__ */ React.createElement("option", { value: "off" }, "不通知")), mode === "qq" && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("input", { "aria-label": "通知地址", placeholder: "http://127.0.0.1:3100/api/socialV2/live-report", ...field("reportHook", R.notifyWebhook || "") }), /* @__PURE__ */ React.createElement(Btn, { disabled: pending, onClick: () => save({ report: { notify: "qq", notifyWebhook: val("reportHook", R.notifyWebhook) } }, ["reportHook"]) }, "保存地址")), /* @__PURE__ */ React.createElement("p", null, "填写本机 QQ 桥的接收地址。通知失败不影响本地战报。"))));
      }
      function system() {
        const hooks = cfg.webhookAllowlist || [];
        return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Box, { title: "运行环境", icon: "settings", action: /* @__PURE__ */ React.createElement(Flag, { tone: py?.ok ? "green" : py ? "amber" : "" }, py?.ok ? "Python " + py.version : py ? "待检查" : "检测中") }, /* @__PURE__ */ React.createElement(Line, { title: "B 站凭证", hint: "这里只检查本机凭证文件是否存在。" }, /* @__PURE__ */ React.createElement(Flag, { tone: st.has_credential ? "green" : "amber" }, st.has_credential ? "已保存" : "未找到")), /* @__PURE__ */ React.createElement("div", { className: "formblock" }, /* @__PURE__ */ React.createElement("label", null, "Python 路径", /* @__PURE__ */ React.createElement("input", { "aria-label": "Python 路径", placeholder: "留空自动查找插件虚拟环境与系统路径", ...field("python", cfg.pythonPath || "") })), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Btn, { tone: "primary", disabled: pending, onClick: () => save({ pythonPath: val("python", cfg.pythonPath) }, ["python"]) }, "保存路径"), /* @__PURE__ */ React.createElement(Btn, { icon: "reload", disabled: pending || !py, onClick: () => transact("环境自检", () => checkPython(true)) }, "重新自检")), /* @__PURE__ */ React.createElement("p", null, "数据目录 · ", st.home), /* @__PURE__ */ React.createElement("p", null, "当前解释器 · ", py?.python || (py ? "未找到" : "正在检查…")), py && !py.ok && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("p", { className: "warn" }, py.error), py.tried?.map((item, i) => /* @__PURE__ */ React.createElement("p", { key: i }, item.python, " · ", item.missing?.join("、") || item.stderr || "不可用"))))), /* @__PURE__ */ React.createElement(Box, { title: "唤醒通知白名单", icon: "link" }, /* @__PURE__ */ React.createElement("p", null, "监听时只能向这里指定的地址发送通知。每行一个地址，留空则只记录提示。"), /* @__PURE__ */ React.createElement("textarea", { rows: 4, "aria-label": "Webhook 白名单", placeholder: "https://example.com/bili/wake", ...field("allowlist", hooks.join("\n")) }), /* @__PURE__ */ React.createElement("p", null, "仅填写域名会允许该域名下的所有路径。建议指定完整路径，并确认地址可信。"), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement(Btn, { disabled: pending, tone: "primary", onClick: () => save({ webhookAllowlist: val("allowlist", hooks.join("\n")).split("\n").map((s) => s.trim()).filter(Boolean) }, ["allowlist", "hook"]) }, "保存白名单"), /* @__PURE__ */ React.createElement("small", null, "已保存 ", hooks.length, " 个地址")), !!hooks.length && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "已保存的地址"), /* @__PURE__ */ React.createElement("pre", null, hooks.join("\n")))), /* @__PURE__ */ React.createElement(Box, { title: "插件日志", icon: "terminal", action: /* @__PURE__ */ React.createElement("small", null, "最近 25 行") }, /* @__PURE__ */ React.createElement("pre", null, st.log_tail?.join("\n") || "暂无日志")));
      }
      const refresh = () => {
        tell(null);
        void load();
        void checkPython();
        setModels(null);
        if (tab === "archive" && archive === "reports" && reports !== null && repRoom) void listReports(repRoom);
      };
      const sections = { desk, rooms: manage, media, chat, archive: () => /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "segment" }, [["memory", "直播间记忆"], ["reports", "下播战报"]].map(([k, v]) => /* @__PURE__ */ React.createElement("button", { type: "button", key: k, "aria-pressed": archive === k, onClick: () => {
        setArchive(k);
        ask("");
        setText("");
        setQuotes({});
      } }, v))), archive === "memory" ? memory() : review()), system };
      return /* @__PURE__ */ React.createElement("div", { ref: root, className: theme }, /* @__PURE__ */ React.createElement("datalist", { id: "bl-room-suggestions" }, roomIds.map((id) => /* @__PURE__ */ React.createElement("option", { key: id, value: id }, name(id)))), /* @__PURE__ */ React.createElement("header", { className: "mast" }, /* @__PURE__ */ React.createElement("svg", { className: "lines", "aria-hidden": "true", viewBox: "0 0 360 106", preserveAspectRatio: "none" }, Array.from({ length: 19 }, (_, i) => /* @__PURE__ */ React.createElement("path", { key: i, d: "M-5 " + (101 - i * 2) + " C 70 " + (128 - i * 3) + " 100 " + (12 + i * 3) + " 161 " + (44 + i * 2) + " S 249 " + (128 - i * 4) + " 365 " + (3 + i * 2), stroke: "currentColor", strokeWidth: ".85", fill: "none" }))), /* @__PURE__ */ React.createElement("div", { className: "brand" }, /* @__PURE__ */ React.createElement(Icon, { name: "radio", size: 26 })), /* @__PURE__ */ React.createElement("div", { className: "grow" }, /* @__PURE__ */ React.createElement("h2", null, "直播工作台"), /* @__PURE__ */ React.createElement("div", { className: "facts" }, /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => go("system") }, /* @__PURE__ */ React.createElement("i", { className: !py ? "" : py.ok ? "good" : "caution" }), py?.ok ? "Python 就绪" : !py ? "检测环境中" : "环境待检查"), /* @__PURE__ */ React.createElement("button", { type: "button", onClick: () => go("system") }, /* @__PURE__ */ React.createElement("i", { className: st.has_credential ? "good" : "caution" }), st.has_credential ? "凭证已保存" : "缺少凭证"))), /* @__PURE__ */ React.createElement("div", { className: "refresh" }, /* @__PURE__ */ React.createElement(Btn, { icon: "reload", disabled: pending, onClick: refresh, "aria-label": "刷新状态" }, refreshing ? "刷新中" : "刷新"), /* @__PURE__ */ React.createElement("small", null, time(stamp), " 更新"))), /* @__PURE__ */ React.createElement("div", { className: "dock" }, /* @__PURE__ */ React.createElement("nav", { "aria-label": "直播插件分区" }, nav.map(([key, icon, title]) => /* @__PURE__ */ React.createElement("button", { key, type: "button", "aria-current": key === tab ? "page" : void 0, onClick: () => go(key) }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 16 }), title, key === "rooms" && !!requests.length && /* @__PURE__ */ React.createElement("b", null, requests.length)))), (working || error || notice) && /* @__PURE__ */ React.createElement("div", { className: "notice " + (!working && (error || notice?.bad) ? "bad" : ""), role: error || notice?.bad ? "alert" : "status" }, /* @__PURE__ */ React.createElement(Icon, { name: working ? "time" : error || notice?.bad ? "alert" : "check" }), /* @__PURE__ */ React.createElement("span", { className: "grow" }, working ? working + "…" : error || notice?.message), !working && (error ? /* @__PURE__ */ React.createElement(Btn, { disabled: refreshing, onClick: refresh }, "重试") : /* @__PURE__ */ React.createElement(Btn, { icon: "close", tone: "link", "aria-label": "关闭提示", onClick: () => tell(null) })))), /* @__PURE__ */ React.createElement("div", { className: "page", key: tab, "aria-label": nav.find((x) => x[0] === tab)[2] }, sections[tab]()));
    }
    return {
      inject: ["slots"],
      apply(ctx) {
        const style = document.createElement("style");
        style.textContent = css;
        document.head.appendChild(style);
        ctx.effect(() => () => style.remove(), "dsh-bili-live-style");
        const slots = (typeof ctx.get === "function" ? ctx.get("slots") : void 0) || ctx.slots;
        if (slots) slots.inject("settings.section", () => slots.register({ name: "settings.section", id: "bili-live", order: 45, label: "B站直播" }, () => /* @__PURE__ */ React.createElement(Panel, null)));
      }
    };
  }
});
