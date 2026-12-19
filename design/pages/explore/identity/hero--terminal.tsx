import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useEffect, useRef, useState } from "react"

export const size = { w: 1440, h: 900 }

const style = `
.terminal {
  --ink:#f1f3f5; --calm:#9fa7ad; --base:#08090b; --sub:#101215; --line:#292c30;
  --mono:"Geist Mono Variable",monospace; --mint:#42ead5;
  font:15px/1.5 "Geist Variable",sans-serif; letter-spacing:-.02em;
  width:1440px;height:900px; background:var(--base); color:var(--ink);
  isolation:isolate; position:relative;overflow:hidden;
}
.terminal *{box-sizing:border-box}
.terminal button {display:inline-flex;align-items:center;justify-content:center;gap:8px; padding:0; color:inherit;background:none;border:0;cursor:pointer;font:inherit;letter-spacing:inherit;transition:background .18s,color .18s,border-color .18s, transform .18s}
.terminal button:hover {color:white}
.terminal button:focus-visible {outline:1px solid var(--mint);outline-offset:3px}
.terminal button:active {transform:translateY(1px)}
.terminal header {height:87px; display:flex;align-items:center;justify-content:space-between;margin:0 74px;}
.terminal .wordmark {display:flex;align-items:center; gap:9px; font-size:21px;letter-spacing:-1.1px;font-weight:625}
.terminal nav {display:flex;align-items:center;gap:32px;font-size:14px;color:#b8bec5;font-weight:480}
.terminal .self {border-radius:8px;border:1px solid #303439; padding:8px 14px; color:#e4e6eb}
.terminal .self:hover {background:#17191d}
.terminal .frame {width:792px;margin:105px auto 0}
.terminal h1 {display:flex;align-items:center; gap:19px; margin:0; font-size:67px; font-weight:550; letter-spacing:-4px;line-height:1.08}
.terminal .title p {margin:14px 0 36px; font-size:19px;color:#aab1b9;letter-spacing:-.42px}
.terminal .stars {display:flex;gap:4px; padding-top:7px; color:var(--mint)}
.terminal .stars svg {transition:transform .65s cubic-bezier(.18,.85,.25,1)}
.terminal .stars svg:nth-child(2){transition-delay:.07s}
.terminal .stars svg:nth-child(3){transition-delay:.14s}
.terminal.play .stars svg {transform:rotate(90deg)}
.terminal .box {background:var(--sub); border:1px solid #33363c; border-radius:15px;position:relative;transition:border-color .22s}
.terminal .box:focus-within {border-color:#467770}
.terminal .toolbar,.terminal .actions {display:flex;align-items:center;justify-content:space-between;color:#b6bcc4;height:54px;padding:0 22px; font-size:14px;font-weight:480}
.terminal .toolbar {border-bottom:1px solid var(--line); padding-left:10px}
.terminal .tabs {height:100%;display:flex;position:relative}
.terminal .tabs .indicator {position:absolute;width:92px;height:2px; background:var(--mint); bottom:-1px;left:0;transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.terminal .env .indicator {transform:translateX(92px)}
.terminal .tabs button {width:92px;height:100%; font-size:14px;color:#9098a1}
.terminal .tabs button:hover, .terminal .tabs button[aria-pressed=true] {color:var(--ink)}
.terminal .tabs button[aria-pressed=true] svg {color:var(--mint)}
.terminal .tabs button:nth-child(2){font:14px var(--mono)}
.terminal .actions {height:76px;padding:0 16px 0 23px;border-top:1px solid var(--line)}
.terminal .editor {position:relative;height:232px;background:#0c0e11;font:16px/28px var(--mono);letter-spacing:-.24px;display:flex;flex-direction:column}
.terminal .input {position:relative; flex:1; min-height:0;overflow:hidden}
.terminal .input textarea,.terminal .input pre {color:#dfe3e8; font:inherit;letter-spacing:inherit; padding:22px 26px 22px 64px; background:none; border:none;outline:none; resize:none; margin:0; position:absolute; inset:0; width:100%;height:100%;white-space:pre;tab-size:2; overflow:auto;scrollbar-width:thin;scrollbar-color:#363d45 transparent}
.terminal .input textarea {caret-color:var(--mint);color:transparent}
.terminal .input textarea::placeholder {color:#7b858f}
.terminal .input textarea::selection {background:#439b963d}
.terminal .input pre {pointer-events:none;scrollbar-width:none}
.terminal .input .lines {padding:22px 0; width:46px;color:#59616b;font-size:14px;text-align:right}
.terminal .input .lines::first-line {color:#949da6}
.terminal .input textarea:focus::placeholder {color:#87969e}
.terminal .entry {color:var(--mint)}
.terminal .comment {color:#818997}
.terminal .tray {display:flex;gap:8px;padding:0 18px 16px;overflow:auto;scrollbar-width:thin}
.terminal .tray button {max-width:235px; flex:none; border-radius:6px; border:1px solid var(--line);padding:3px 10px;font-size:13px;background:#171b20}
.terminal .tray span {overflow:hidden;white-space:nowrap; text-overflow:ellipsis}
.terminal .primary {background:var(--mint); color:#04201e; padding:0 16px 0 20px; font-size:15px;font-weight:600; height:44px;border-radius:8px;gap:14px;min-width:169px}
.terminal .primary:hover {background:#77f2e3;color:#041c18}
.terminal .primary small {display:flex;align-items:center; gap:3px; border-left:1px solid #1db4aa; padding-left:13px}
.terminal .below {margin-top:19px; display:flex;align-items:center;justify-content:space-between;color:#9099a3;font-size:14px}
.terminal .warn {color:#f6b389}
.terminal .menu {position:absolute;bottom:61px;left:10px;display:grid;gap:2px;padding:5px;border-radius:10px;background:#191d21; border:1px solid #32373e;width:188px}
.terminal .menu button {height:38px;justify-content:space-between;padding:0 13px;border-radius:6px}
.terminal .menu button:hover {background:#24292f}
.terminal .appear {animation:term-in .24s cubic-bezier(.18,.82,.16,1)}
@keyframes term-in {from {transform:translateY(5px); opacity:0}}
.terminal .waves {position:absolute; inset:0; pointer-events:none; z-index:-1; transition:transform 1s ease,opacity .7s;opacity:.73;mask-image:linear-gradient(to bottom,transparent 11%,black 40%,black 67%,transparent 80%)}
.terminal.play .waves {transform:scale(1.09); opacity:1}
.terminal .dialog {z-index:2; position:absolute; inset:0; background:#020405c4; display:grid;place-items:center}
.terminal .dialog section {background:#101216; border-radius:16px; border:1px solid #35393c; padding:27px 28px 32px;width:458px}
.terminal .dialog h2 {display:flex;align-items:center;justify-content:space-between;font-size:23px;letter-spacing:-.75px;margin:0;font-weight:540}
.terminal .dialog p {margin:20px 0 0; color:#bac2ca;line-height:1.6}
.terminal .dialog p.row {display:flex;justify-content:space-between}
.terminal kbd {font:13px var(--mono); padding:3px 7px;background:#1a1e23; border:1px solid #30353d;border-radius:5px}
.terminal .info {display:flex;align-items:center;gap:9px;margin-left:12px; color:var(--ink)}
.terminal .info svg {color:var(--mint)}
.terminal .done {padding:0 27px;justify-content:center;gap:20px}
.terminal .done input {font:17px var(--mono);letter-spacing:-.3px; color:var(--mint); width:100%;outline:none;border:none;background:none}
.terminal .done p {font:15px "Geist Variable"; color:#99a3ae; margin:0}
.terminal .drop {position:absolute; inset:0; pointer-events:none; border-radius:15px; border:2px dashed var(--mint); background:#0d191b; display:grid;place-items:center;font-size:22px}
@media (prefers-reduced-motion:reduce){.terminal * {transition:none!important;animation:none!important}}
`

function Star() {
  return <svg viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="6.8" aria-hidden="true">
    <path d="M20 1v38M1 20h38M6.5 6.5l27 27m-27 0 27-27"/>
  </svg>
}

function Waves() {
  return <svg className="waves" width="1440" height="900" viewBox="0 0 1440 900" aria-hidden="true">
    <defs>
      <linearGradient id="t-wire" x1="0" x2="1" y1="0" y2="0">
        <stop stopColor="#15b7a9" stopOpacity=".4"/>
        <stop offset=".14" stopColor="#2ed3c9" stopOpacity=".82"/>
        <stop offset=".259" stopColor="#0f574e" stopOpacity="0"/>
        <stop offset=".7" stopColor="#0a7f75" stopOpacity="0"/>
        <stop offset=".87" stopColor="#3ae5ca" stopOpacity=".9"/>
        <stop offset="1" stopColor="#2696b1" stopOpacity=".52"/>
      </linearGradient>
      <path id="strand" d="M-50 337C142 214 159 878 401 458S750 451 1020 482 1190 110 1510 334"/>
    </defs>
    <g fill="none" stroke="url(#t-wire)" strokeWidth=".87">
      <use href="#strand" transform="translate(0 0) scale(1 1.000)"/>
      <use href="#strand" transform="translate(1 11) scale(1 0.983)"/>
      <use href="#strand" transform="translate(2 22) scale(1 0.966)"/>
      <use href="#strand" transform="translate(3 33) scale(1 0.949)"/>
      <use href="#strand" transform="translate(4 44) scale(1 0.932)"/>
      <use href="#strand" transform="translate(5 55) scale(1 0.915)"/>
      <use href="#strand" transform="translate(6 66) scale(1 0.898)"/>
      <use href="#strand" transform="translate(7 77) scale(1 0.881)"/>
      <use href="#strand" transform="translate(8 88) scale(1 0.864)"/>
      <use href="#strand" transform="translate(9 99) scale(1 0.847)"/>
      <use href="#strand" transform="translate(10 110) scale(1 0.830)"/>
      <use href="#strand" transform="translate(11 121) scale(1 0.813)"/>
      <use href="#strand" transform="translate(12 132) scale(1 0.796)"/>
      <use href="#strand" transform="translate(13 143) scale(1 0.779)"/>
      <use href="#strand" transform="translate(14 154) scale(1 0.762)"/>
      <use href="#strand" transform="translate(15 165) scale(1 0.745)"/>
      <use href="#strand" transform="translate(16 176) scale(1 0.728)"/>
      <use href="#strand" transform="translate(17 187) scale(1 0.711)"/>
      <use href="#strand" transform="translate(18 198) scale(1 0.694)"/>
      <use href="#strand" transform="translate(19 209) scale(1 0.677)"/>
      <use href="#strand" transform="translate(20 220) scale(1 0.660)"/>
      <use href="#strand" transform="translate(21 231) scale(1 0.643)"/>
      <use href="#strand" transform="translate(22 242) scale(1 0.626)"/>
      <use href="#strand" transform="translate(23 253) scale(1 0.609)"/>
      <use href="#strand" transform="translate(24 264) scale(1 0.592)"/>
      <use href="#strand" transform="translate(25 275) scale(1 0.575)"/>
      <use href="#strand" transform="translate(26 286) scale(1 0.558)"/>
      <use href="#strand" transform="translate(27 297) scale(1 0.541)"/>
      <use href="#strand" transform="translate(28 308) scale(1 0.524)"/>
      <use href="#strand" transform="translate(29 319) scale(1 0.507)"/>
      <use href="#strand" transform="translate(30 330) scale(1 0.490)"/>
      <use href="#strand" transform="translate(31 341) scale(1 0.473)"/>
      <use href="#strand" transform="translate(32 352) scale(1 0.456)"/>
      <use href="#strand" transform="translate(33 363) scale(1 0.439)"/>
      <use href="#strand" transform="translate(34 374) scale(1 0.422)"/>
      <use href="#strand" transform="translate(35 385) scale(1 0.405)"/>
      <use href="#strand" transform="translate(36 396) scale(1 0.388)"/>
      <use href="#strand" transform="translate(37 407) scale(1 0.371)"/>
      <use href="#strand" transform="translate(38 418) scale(1 0.354)"/>
      <use href="#strand" transform="translate(39 429) scale(1 0.337)"/>
      <use href="#strand" transform="translate(40 440) scale(1 0.320)"/>
      <use href="#strand" transform="translate(41 451) scale(1 0.303)"/>
    </g>
  </svg>
}

const guide = {
  "Security": "Your browser encrypts each secret before sending it. The key stays in the link. Anyone with the full link can open it once, so share it privately.",
  "Integrations": "Run securesend in your terminal, share a link from Slack, or pass a secret to an agent with the CLI.",
  "Self-host": "Host your own SecureSend instance with Docker and Postgres. Encryption still happens in the browser.",
  "Shortcuts": "",
}
const url = "https://send.invalid/s/8qxGMG#NQwX2S-Uu7CFQy"

function EditorLine({value, env}: {value: string; env: boolean}) {
  const match = env && value.match(/^(\s*(?:export\s+)?[\w.-]+\s*)(=)(.*)$/)
  if (match) return <><span className="entry">{match[1]}</span>{match[2]}{match[3]}</>
  if (env && value.trim().startsWith("#")) return <span className="comment">{value}</span>
  return <>{value}</>
}

export default function Terminal() {
  const [secret, type] = useState("")
  const [env, mode] = useState(false)
  const [files, attach] = useState<string[]>([])
  const [expiry, expire] = useState("24 hours")
  const [menu, open] = useState(false)
  const [dialog, show] = useState<keyof typeof guide | null>(null)
  const [done, create] = useState(false)
  const [copied, copy] = useState(false)
  const [active, focus] = useState(false)
  const [empty, warn] = useState(false)
  const [drag, drop] = useState(false)
  const [changed, move] = useState(false)
  const [picked, pick] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const file = useRef<HTMLInputElement>(null)
  const link = useRef<HTMLInputElement>(null)
  const lines = useRef<HTMLPreElement>(null)
  const mirror = useRef<HTMLPreElement>(null)
  const data = secret.split("\n")
  function add(selection: FileList | null) {
    if (!selection?.length) return
    attach([...files,...Array.from(selection, item => item.name)])
    warn(false)
  }
  function change(envMode:boolean) {
    mode(envMode)
    input.current?.focus()
  }
  function submit() {
    open(false)
    if (done) {
      navigator.clipboard.writeText(url).then(() => copy(true)).catch(() => link.current?.select())
    } else if (secret.trim() || files.length) {
      move(true)
      create(true)
      type("")
      attach([])
    } else {
      warn(true)
      input.current?.focus()
    }
  }
  function reset() {
    create(false)
    copy(false)
    mode(false)
    requestAnimationFrame(() => input.current?.focus())
  }
  useEffect(() => {
    function key(event:KeyboardEvent) {
      if (event.key === "Escape") {
        if (dialog || menu) { show(null);open(false) }
        else input.current?.blur()
        return
      }
      if (dialog) return
      const mod = event.metaKey || event.ctrlKey
      if (mod && event.key === "Enter") {
        event.preventDefault()
        submit()
      } else if (!done && !mod && event.target !== input.current && (event.key === "t" || event.key === "e")) {
        event.preventDefault()
        change(event.key === "e")
      } else if (event.target !== input.current && !mod && event.key === "?") show("Shortcuts")
      else if (!done && !mod && event.key === "/" && event.target !== input.current) {
        event.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener("keydown",key)
    return () => window.removeEventListener("keydown",key)
  })
  return <main className={active || done ? "terminal play" : "terminal"} onClick={() => open(false)}>
    <style>{style}</style>
    <Waves/>
    <header data-name="top">
      <div className="wordmark">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="#42ead5">
          <path d="M2 5h7l10 11L9 27H2l10-11zM14 5h7l10 11-10 11h-7l10-11z"/>
        </svg>SecureSend
      </div>
      <nav>
        <button onClick={() => show("Integrations")}>Integrations</button>
        <button onClick={() => show("Security")}>Security</button>
        <button className="self" onClick={() => show("Self-host")}>Self-host
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m3 5 5 5-5 5m7 0h7"/></svg>
        </button>
      </nav>
    </header>
    <div className="frame" data-name="tool">
      <div className="title">
        <h1>Send a secret<span className="stars"><Star/><Star/><Star/></span></h1>
        <p>Turn text, files or environment variables into a link that opens once.</p>
      </div>
      <div className="box" onDragOver={event => {event.preventDefault(); if (!done) drop(true)}} onDragLeave={event => {if (!event.currentTarget.contains(event.relatedTarget as Node)) drop(false)}} onDrop={event => {
        event.preventDefault()
        drop(false)
        if (!done) add(event.dataTransfer.files)
      }}>
        {done ? <div className="appear" key="result">
          <div className="toolbar">
            <div className="info">
              <svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" fill="none"><path d="m2 10 5 5L18 4"/></svg>
              Link ready
            </div>
            Expires in {expiry}
          </div>
          <div className="editor done">
            <input ref={link} aria-label="One-time link" readOnly value={url} onFocus={event => event.target.select()} />
            <p>Anyone with the full link can open it once.</p>
          </div>
        </div> : <div key="compose" className={changed ? "appear" : ""}>
          <div className="toolbar">
            <div className={env ? "tabs env" : "tabs"}>
              <button data-name="text" aria-pressed={!env} onClick={() => change(false)}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"><path d="M3 5h14M3 10h14M3 15h8"/></svg>
                Text
              </button>
              <button data-name="env" aria-pressed={env} onClick={() => change(true)}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 3q-3 0-3 2v3q0 2-3 2 3 0 3 2v3q0 2 3 2M13 3q3 0 3 2v3q0 2 3 2-3 0-3 2v3q0 2-3 2"/></svg>
                .env
              </button>
              <div className="indicator"/>
            </div>
            <input ref={file} type="file" multiple hidden onChange={event => {add(event.target.files);event.target.value = ""}}/>
            <button onClick={() => file.current?.click()}>
              <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" fill="none" strokeLinecap="round"><path d="M20 11 11 20a6 6 0 0 1-8-9l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8"/></svg>
              Add files
            </button>
          </div>
          <div className="editor">
            <div className="input">
              <pre aria-hidden="true" ref={lines} className="lines">{data.map((_,n) => n+1).join("\n")}</pre>
              <pre aria-hidden="true" ref={mirror}>{data.map((line,n) => <span key={n}><EditorLine value={line} env={env}/>{"\n"}</span>)}</pre>
              <textarea data-name="field" ref={input} value={secret} aria-label="Secret" autoComplete="off" spellCheck={false} wrap="off" placeholder={env ? "API_KEY=" : "Paste a secret or drop files here..."} onChange={event => {type(event.target.value);warn(false)}} onFocus={() => focus(true)} onBlur={() => focus(false)} onScroll={event => {
                if (lines.current) lines.current.scrollTop = event.currentTarget.scrollTop
                if (mirror.current) mirror.current.scrollTo(event.currentTarget.scrollLeft,event.currentTarget.scrollTop)
              }}/>
            </div>
            {!!files.length && <div className="tray">{files.map((item,n) => <button key={n} className="appear" onClick={() => attach(files.filter((_,index) => index !== n))} aria-label="Remove file"><span>{item}</span> ×</button>)}</div>}
          </div>
        </div>}
        <div className="actions">
          {done ? <button className="appear" data-name="reset" onClick={reset}>New secret</button> : <button data-name="expiry" aria-expanded={menu} onClick={event => {event.stopPropagation();open(!menu)}}>
            <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round"><circle cx="10" cy="10" r="8"/><path d="M10 6v4l3 2"/></svg>
            <span key={expiry} className={picked ? "appear" : ""}>Expires in {expiry}</span>
            <svg width="14" height="14" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round"><path d="m4 6 4 4 4-4"/></svg>
          </button>}
          {menu && <div className="menu appear">{["15 minutes", "1 hour", "24 hours", "3 days"].map(time =>
            <button key={time} onClick={() => {pick(true); expire(time)}}>{time}{time === expiry && <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#42ead5" strokeWidth="2"><path d="m3 10 5 5 9-10"/></svg>}</button>
          )}</div>}
          <button data-name="submit" className="primary" onClick={submit}>
            <span key={done ? copied ? "copied" : "copy" : "create"} className={changed ? "appear" : ""}>{done ? copied ? "Copied" : "Copy link" : "Create link"}</span>
            <small>
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M6 6H3.5a2.5 2.5 0 1 1 2.5-2.5v11A2.5 2.5 0 1 1 3.5 12h11a2.5 2.5 0 1 1-2.5 2.5v-11A2.5 2.5 0 1 1 14.5 6Z"/></svg>
              <svg width="15" height="15" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M15 4v7H3m4-4-4 4 4 4"/></svg>
            </small>
          </button>
        </div>
        {drag && <div className="drop appear">Drop files here</div>}
      </div>
      <div className="below">
        {empty ? <span className="warn appear">Paste a secret or add a file first.</span> : <span>Encrypted in your browser. No account needed.</span>}
        <button data-name="shortcuts" onClick={() => show("Shortcuts")}>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="1" y="4" width="18" height="12" rx="2"/><path d="M4 8h1m2 0h1m1.5 0h1m1.5 0h1m2 0h1M5 10.5h1m2 0h1m2 0h1m2 0h1M7 13h6"/></svg>
          Shortcuts
        </button>
      </div>
    </div>
    {dialog && <aside data-name="info" className="dialog appear" onClick={() => show(null)}>
      <section role="dialog" aria-modal="true" aria-label={dialog} onClick={event => event.stopPropagation()}>
        <h2>{dialog}<button aria-label="Close" onClick={() => show(null)}>×</button></h2>
        {dialog === "Shortcuts" ? <>
          <p className="row">Focus editor <kbd>/</kbd></p>
          <p className="row">Focus Text or .env <kbd>T / E</kbd></p>
          <p className="row">Create or copy link <kbd>Cmd + Enter</kbd></p>
          <p className="row">Leave editor <kbd>Esc</kbd></p>
          <p>On Windows and Linux, use Ctrl instead of Cmd.</p>
        </> : <p>{guide[dialog]}</p>}
      </section>
    </aside>}
  </main>
}
