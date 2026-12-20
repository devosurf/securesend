import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { knob } from "spool"
import { useRef, useState } from "react"

export const size = { w: 1440, h: 900 }
export const states = {
  written: { phase: "written" },
  created: { phase: "created" },
}

const link = "https://securesend.invalid/o/W4nTq8Lc#pX2vR7eKm0aHs5bYd9uF"
const sample = "staging admin\nuser: ops@acme.invalid\npass: lantern-copper-31"
const spans = ["1 hour", "1 day", "7 days"]
const orbit = "M 220 546 A 500 180 0 1 1 1220 546 A 500 180 0 1 1 220 546 Z"

const look = `
.orbit {
  --ground: #0a0e0f;
  --plate: #0d1314;
  --line: #1d2a2b;
  --line2: #2b3b3c;
  --ink: #e4ebe9;
  --ink2: #9fb0ad;
  --ink3: #6a7c79;
  --teal: #86d3c4;
  --ease: cubic-bezier(.45,0,.2,1);
  width: 1440px; height: 900px; overflow: hidden; position: relative; isolation: isolate;
  background: var(--ground); color: var(--ink);
  font: 400 16px/1.5 "Geist Variable", system-ui, sans-serif;
  display: flex; flex-direction: column; align-items: center;
}
.orbit * { box-sizing: border-box }
.orbit button, .orbit textarea { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; letter-spacing: inherit }
.orbit button { cursor: pointer }
.orbit button:focus-visible, .orbit label:focus-within { outline: 1px solid var(--teal); outline-offset: 4px }
.orbit button:disabled { cursor: default }

.orbit .rings { position: absolute; inset: 0; z-index: -1; pointer-events: none }
.orbit .rings ellipse { fill: none; stroke: var(--line); stroke-width: 1 }
.orbit .rings .fine { stroke: #182324; stroke-dasharray: 1 4 }
.orbit .rings .tick { stroke: var(--line2) }
.orbit .dot {
  position: absolute; left: 0; top: 0; width: 7px; height: 7px; border-radius: 50%; z-index: -1;
  background: var(--teal); pointer-events: none;
  offset-path: path("${orbit}"); offset-rotate: 0deg; offset-anchor: center;
  transition: offset-distance .5s var(--ease);
}
.orbit .dot.far { transition: offset-distance 1.8s var(--ease) }

.orbit header.top { width: 100%; height: 84px; padding: 0 56px; display: flex; align-items: center; justify-content: space-between }
.orbit .brand { display: flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 520; letter-spacing: -.01em }
.orbit nav { display: flex; gap: 30px; font: 400 13px/1 "Geist Mono Variable", monospace; color: var(--ink2) }
.orbit nav a { color: inherit; text-decoration: none; padding: 6px 0; border-bottom: 1px solid transparent; transition: color .2s, border-color .2s }
.orbit nav a:hover { color: var(--ink); border-color: var(--line2) }

.orbit h1 { margin: 96px 0 0; font-size: 62px; line-height: 1.05; font-weight: 300; letter-spacing: -.035em; text-align: center }
.orbit h1 em { font-style: normal; color: var(--teal) }
.orbit .lede { margin: 18px 0 0; width: 540px; text-align: center; font-size: 17px; line-height: 1.55; color: var(--ink2) }
.orbit .lede code { font: 400 15px "Geist Mono Variable", monospace; color: var(--ink) }

.orbit .plate {
  margin-top: 106px; width: 600px; height: 250px; background: var(--plate);
  border: 1px solid var(--line2); border-radius: 3px; outline: 1px solid var(--line); outline-offset: -6px;
  display: flex; flex-direction: column; padding: 6px; transition: border-color .3s
}
.orbit .plate.over { border-color: var(--teal) }
.orbit .write { flex: 1; position: relative; display: flex; flex-direction: column; min-height: 0 }
.orbit textarea {
  flex: 1; resize: none; outline: 0; min-height: 0; padding: 20px 22px 6px;
  font: 400 15px/1.65 "Geist Mono Variable", monospace; color: var(--ink); caret-color: var(--teal)
}
.orbit textarea::placeholder { color: var(--ink3); font: 300 18px/1.5 "Geist Variable", sans-serif }
.orbit .try { position: absolute; right: 18px; top: 18px; font: 400 12px/1 "Geist Mono Variable", monospace; color: var(--ink3); padding: 6px 0; border-bottom: 1px solid var(--line2); transition: color .2s, border-color .2s }
.orbit .try:hover { color: var(--teal); border-color: var(--teal) }
.orbit .files { padding: 0 22px 8px; display: flex; flex-wrap: wrap; gap: 4px 18px; font: 400 12px/20px "Geist Mono Variable", monospace; color: var(--ink2) }
.orbit .files span { display: inline-flex; gap: 8px; animation: orbit-in .3s ease both }
.orbit .files button { color: var(--ink3); transition: color .2s }
.orbit .files button:hover { color: var(--ink) }

.orbit .row { height: 58px; border-top: 1px solid var(--line); display: flex; align-items: center; padding: 0 10px 0 20px; gap: 26px }
.orbit .attach { position: relative; font-size: 14px; color: var(--ink2); display: inline-flex; align-items: center; gap: 7px; cursor: pointer; transition: color .2s }
.orbit .attach:hover { color: var(--ink) }
.orbit .attach input { position: absolute; width: 1px; height: 1px; opacity: 0 }
.orbit .attach b { font-weight: 300; font-size: 18px; line-height: 1; transition: transform .3s var(--ease) }
.orbit .attach:hover b { transform: rotate(90deg) }
.orbit .span { display: flex; align-items: center; gap: 4px; font-size: 14px; color: var(--ink3) }
.orbit .span > span { margin-right: 6px }
.orbit .span .opts { position: relative; display: flex }
.orbit .span button { width: 58px; height: 30px; color: var(--ink2); transition: color .2s }
.orbit .span button:hover { color: var(--ink) }
.orbit .span button[aria-pressed=true] { color: var(--ink) }
.orbit .rule { position: absolute; left: 9px; bottom: 2px; width: 40px; height: 1px; background: var(--teal); transition: transform .35s var(--ease) }
.orbit .rule.at1 { transform: translateX(58px) }
.orbit .rule.at2 { transform: translateX(116px) }

.orbit .make {
  margin-left: auto; height: 40px; padding: 0 18px; border-radius: 2px; display: inline-flex; align-items: center; gap: 12px;
  background: var(--teal); color: #072520; font-size: 15px; font-weight: 520; transition: background .2s, color .2s
}
.orbit .make svg { transition: transform .3s var(--ease) }
.orbit .make:enabled:hover { background: #a6e3d7 }
.orbit .make:enabled:hover svg { transform: translateX(3px) }
.orbit .make:enabled:active { background: #6fbfb0 }
.orbit .make:disabled { background: transparent; color: var(--ink3); box-shadow: inset 0 0 0 1px var(--line2) }

.orbit .made { flex: 1; display: flex; flex-direction: column; padding: 22px 22px 0; animation: orbit-in .45s ease .5s both }
.orbit .made .label { font: 400 12px/1 "Geist Mono Variable", monospace; color: var(--ink3); display: flex; justify-content: space-between }
.orbit .made .url { margin-top: 16px; font: 400 15px/1.6 "Geist Mono Variable", monospace; color: var(--ink); white-space: nowrap; letter-spacing: -.02em }
.orbit .made .url em { font-style: normal; color: var(--teal) }
.orbit .made p { margin: 12px 0 0; font-size: 14px; color: var(--ink2) }
.orbit .again { font-size: 14px; color: var(--ink2); padding: 4px 0; border-bottom: 1px solid var(--line2); transition: color .2s, border-color .2s }
.orbit .again:hover { color: var(--ink); border-color: var(--ink3) }
.orbit .make.copied, .orbit .make.copied:enabled:hover { background: #12302b; color: var(--teal) }

.orbit .fine { margin-top: 104px; font-size: 14px; color: var(--ink3) }
@keyframes orbit-in { from { opacity: 0 } }
@media (prefers-reduced-motion: reduce) {
  .orbit *, .orbit .dot, .orbit .dot.far { transition: none !important; animation: none !important }
}
`

function Mark() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <ellipse cx="12" cy="12" rx="10.5" ry="5.5" transform="rotate(-24 12 12)" stroke="#e4ebe9" strokeWidth="1.3" />
    <circle cx="19.2" cy="5.8" r="2.4" fill="#86d3c4" stroke="#0a0e0f" strokeWidth="1.4" />
  </svg>
}

function Arrow() {
  return <svg width="14" height="10" viewBox="0 0 14 10" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M0 5h12.5M8.5 1l4 4-4 4" /></svg>
}

function Rings() {
  return <svg className="rings" width="1440" height="900" viewBox="0 0 1440 900" aria-hidden="true" data-name="rings">
    <ellipse className="fine" cx="720" cy="546" rx="476" ry="166" />
    <ellipse cx="720" cy="546" rx="500" ry="180" />
    <ellipse cx="720" cy="546" rx="524" ry="194" />
    <path className="tick" d="M196 546h-14M1244 546h14M720 352v-10M720 740v10" />
  </svg>
}

export default function SendOrbit() {
  const start = knob("phase", "empty", { options: ["empty", "written", "created"] })
  const [text, setText] = useState(start === "empty" ? "" : sample)
  const [files, setFiles] = useState<string[]>([])
  const [span, setSpan] = useState(2)
  const [made, setMade] = useState(start === "created")
  const [copied, setCopied] = useState(false)
  const [laps, setLaps] = useState(0)
  const [far, setFar] = useState(false)
  const [over, setOver] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const ready = text.trim().length > 0 || files.length > 0
  const creep = Math.min(text.length, 160) / 10
  const along = made ? (copied ? 64 : 50) : 4 + creep
  const distance = laps * 100 + along + "%"

  function create() {
    if (!ready) return
    setFar(true)
    setMade(true)
  }
  function copy() {
    navigator.clipboard?.writeText(link).catch(() => undefined)
    setFar(true)
    setCopied(true)
  }
  function reset() {
    setFar(true)
    setLaps(laps + 1)
    setMade(false)
    setCopied(false)
    setText("")
    setFiles([])
    requestAnimationFrame(() => input.current?.focus())
  }
  function add(list: FileList | null) {
    if (list) setFiles(current => [...current, ...Array.from(list, file => file.name)])
  }

  return <main className="orbit">
    <style>{look}</style>
    <Rings />
    <i className={far ? "dot far" : "dot"} style={{ offsetDistance: distance }} onTransitionEnd={() => setFar(false)} aria-hidden="true" />

    <header className="top" data-name="nav">
      <div className="brand"><Mark />SecureSend</div>
      <nav>
        <a href="#integrations">integrations</a>
        <a href="#security">security</a>
        <a href="#self-host">self-host</a>
      </nav>
    </header>

    <h1 data-name="heading">One link, <em>opened once.</em></h1>
    <p className="lede" data-name="lede">This tab encrypts what you send. The key rides in the link after the <code>#</code>, so our server never sees it.</p>

    <section className={over ? "plate over" : "plate"} data-name="composer"
      onDragOver={event => { event.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={event => { event.preventDefault(); setOver(false); if (!made) add(event.dataTransfer.files) }}
      onKeyDown={event => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") create() }}>
      {made ? <>
        <div className="made" data-name="link">
          <div className="label"><span>your link</span><span>opens once, within {spans[span]}</span></div>
          <div className="url">https://securesend.invalid/o/W4nTq8Lc<em>#pX2vR7eKm0aHs5bYd9uF</em></div>
          <p>Send it the way you would send the secret itself. Our copy is deleted when it opens.</p>
        </div>
        <div className="row">
          <button className="again" data-name="again" onClick={reset}>New secret</button>
          <button className={copied ? "make copied" : "make"} data-name="copy" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
        </div>
      </> : <>
        <div className="write">
          <textarea ref={input} data-name="secret" value={text} spellCheck={false} aria-label="Secret"
            placeholder="Paste or type the secret" onChange={event => setText(event.target.value)} />
          {!ready && <button className="try" data-name="sample" onClick={() => setText(sample)}>use a sample</button>}
          {files.length > 0 && <div className="files">
            {files.map((name, index) => <span key={name + index}>{name}
              <button aria-label={"Remove " + name} onClick={() => setFiles(current => current.filter((_, at) => at !== index))}>remove</button>
            </span>)}
          </div>}
        </div>
        <div className="row" data-name="controls">
          <label className="attach" data-name="attach"><b>+</b>Attach
            <input type="file" multiple onChange={event => { add(event.target.files); event.target.value = "" }} />
          </label>
          <div className="span" data-name="expiry" role="group" aria-label="Expires within">
            <span>within</span>
            <div className="opts">
              {spans.map((label, index) => <button key={label} aria-pressed={span === index} onClick={() => setSpan(index)}>{label}</button>)}
              <i className={"rule at" + span} />
            </div>
          </div>
          <button className="make" data-name="create" disabled={!ready} onClick={create}>Create link<Arrow /></button>
        </div>
      </>}
    </section>

    <p className="fine" data-name="caveat">Anyone with the full link can open it.</p>
  </main>
}
