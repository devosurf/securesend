import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { useRef, useState, type DragEvent } from "react"
import { knob } from "spool"

export const size = { w: 1440, h: 900 }
export const states = {
  filled: { secret: "DATABASE_URL=postgres://deploy:Vb7q-2mXr-Lk9e@db.internal.invalid:5432/orders" },
  ready: { phase: "ready" },
}

const look = `
.leaf {
  --ground: #0b0d0c;
  --sheet: #121614;
  --rim: #1f2623;
  --rim-lit: #2c3632;
  --ink: #ecefea;
  --soft: #a3aca7;
  --quiet: #6c7671;
  --mint: #b9ecd4;
  --mint-deep: #7fcfae;
  --leaf-r: 40px 12px 40px 12px;
  --ease: cubic-bezier(.22,.8,.26,1);
  --mono: "Geist Mono Variable", ui-monospace, monospace;
  position: relative;
  height: 900px;
  overflow: hidden;
  color: var(--ink);
  background:
    radial-gradient(760px 620px at 78% 52%, #121c18 0%, #0e1311 45%, transparent 75%),
    var(--ground);
  font: 380 17px/1.6 "Geist Variable", system-ui, sans-serif;
  letter-spacing: -.006em;
  color-scheme: dark;
}
.leaf * { box-sizing: border-box }
.leaf button, .leaf textarea { font: inherit; color: inherit; letter-spacing: inherit; background: none; border: 0; padding: 0; margin: 0; outline: 0 }
.leaf button { cursor: pointer; transition: color .25s, background-color .25s, opacity .25s, transform .25s var(--ease) }
.leaf button:focus-visible { outline: 1.5px solid var(--mint); outline-offset: 4px; border-radius: 10px }
.leaf button:disabled { cursor: default }

.leaf .nav { height: 104px; padding: 0 112px; display: flex; align-items: center; justify-content: space-between }
.leaf .brand { display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 520; letter-spacing: -.02em; color: var(--ink); text-decoration: none }
.leaf .links { display: flex; gap: 40px; font-size: 15px; color: var(--soft) }
.leaf .links a { color: inherit; text-decoration: none; transition: color .25s }
.leaf .links a:hover { color: var(--ink) }

.leaf .hero { height: 796px; padding: 0 112px 72px; display: grid; grid-template-columns: 480px 600px; justify-content: space-between; align-items: center }
.leaf h1 { margin: 0; font-size: 66px; line-height: 1.06; font-weight: 330; letter-spacing: -.042em }
.leaf h1 span { display: block; color: var(--soft) }
.leaf h1 i { font-style: normal; color: var(--mint) }
.leaf .lede { margin: 36px 0 0; max-width: 420px; font-size: 19px; line-height: 1.65; color: var(--soft) }
.leaf .caveat { margin: 28px 0 0; max-width: 400px; font-size: 15px; line-height: 1.6; color: var(--quiet); display: flex; gap: 12px }
.leaf .caveat:before { content: ""; flex: none; width: 1px; background: var(--rim-lit); margin: 3px 0 }

.leaf .sheet {
  height: 520px;
  background: var(--sheet);
  border: 1px solid var(--rim);
  border-radius: var(--leaf-r);
  padding: 36px 40px 32px;
  display: flex; flex-direction: column;
  transition: border-color .35s var(--ease), background-color .35s var(--ease);
}
.leaf .sheet.over { border-color: var(--mint-deep); background: #131b18 }
.leaf .phase { flex: 1; display: flex; flex-direction: column; min-height: 0 }
.leaf .phase.moved { animation: leaf-in .5s var(--ease) both }
@keyframes leaf-in { from { opacity: 0; transform: translateY(8px) } }

.leaf textarea {
  flex: 1; min-height: 0; resize: none; width: 100%;
  font: 400 16px/1.75 var(--mono); letter-spacing: -.01em; color: var(--ink);
  caret-color: var(--mint);
  transition: opacity .4s var(--ease);
}
.leaf textarea::placeholder { font: 360 22px/1.5 "Geist Variable", system-ui, sans-serif; letter-spacing: -.02em; color: var(--quiet) }
.leaf .locking textarea { opacity: .28 }

.leaf .files { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; min-height: 40px; margin-top: 12px }
.leaf .add { display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 16px 0 10px; border-radius: 20px 6px 20px 6px; color: var(--soft); font-size: 15px }
.leaf .add i { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--rim-lit); transition: border-color .25s, color .25s }
.leaf .add:hover:enabled { color: var(--ink); background: #ffffff06 }
.leaf .add:hover:enabled i { border-color: var(--mint-deep); color: var(--mint) }
.leaf .chip { display: inline-flex; align-items: center; gap: 10px; height: 40px; padding: 0 8px 0 16px; border-radius: 20px 6px 20px 6px; background: #19201d; font-size: 14px; color: var(--ink); animation: leaf-in .4s var(--ease) both }
.leaf .chip small { font: 400 12px var(--mono); color: var(--quiet) }
.leaf .chip button { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; color: var(--quiet) }
.leaf .chip button:hover { color: var(--ink); background: #ffffff0d }

.leaf .rule { height: 1px; background: var(--rim); margin: 20px 0 22px; position: relative; overflow: hidden }
.leaf .rule b { position: absolute; inset: 0; background: var(--mint-deep); transform-origin: left; transform: scaleX(0) }
.leaf .locking .rule b { animation: leaf-draw .9s var(--ease) forwards }
@keyframes leaf-draw { to { transform: scaleX(1) } }

.leaf .foot { display: flex; align-items: center; justify-content: space-between; gap: 20px }
.leaf .expiry { display: flex; align-items: center; gap: 16px; font-size: 15px; color: var(--quiet) }
.leaf .choices { position: relative; display: flex }
.leaf .choices button { width: 76px; height: 40px; font-size: 15px; color: var(--quiet) }
.leaf .choices button:hover:enabled { color: var(--soft) }
.leaf .choices button[aria-pressed=true] { color: var(--ink) }
.leaf .dot { position: absolute; left: 35px; bottom: 2px; width: 6px; height: 6px; border-radius: 50%; background: var(--mint); transition: transform .45s var(--ease) }
.leaf .dot.d1 { transform: translateX(76px) }
.leaf .dot.d2 { transform: translateX(152px) }

.leaf .go {
  height: 52px; padding: 0 28px; border-radius: 26px 8px 26px 8px;
  background: var(--mint); color: #0b1410; font-size: 16px; font-weight: 520; letter-spacing: -.012em;
  display: inline-flex; align-items: center; gap: 10px; white-space: nowrap;
}
.leaf .go:hover:enabled { background: #d2f5e4; transform: translateY(-1px) }
.leaf .go:active:enabled { transform: translateY(1px) scale(.985) }
.leaf .go:disabled { background: #1a211e; color: var(--quiet) }
.leaf .go.done, .leaf .go.done:hover:enabled { background: #1d2a24; color: var(--mint); transform: none }
.leaf .go span { display: inline-flex; align-items: center; gap: 10px; animation: leaf-in .35s var(--ease) both }
.leaf .go span.still { animation: none }

.leaf .ready h2 { margin: 0; font-size: 26px; line-height: 1.3; font-weight: 360; letter-spacing: -.03em }
.leaf .ready p { margin: 10px 0 0; font-size: 15px; color: var(--soft) }
.leaf .well {
  margin-top: 28px; padding: 22px 24px; border-radius: 24px 8px 24px 8px; background: var(--ground); border: 1px solid var(--rim);
  font: 400 16px/1.7 var(--mono); letter-spacing: -.01em; color: var(--ink); word-break: break-all;
}
.leaf .well em { font-style: normal; color: var(--mint) }
.leaf .note { margin-top: 16px; font-size: 14px; line-height: 1.6; color: var(--quiet); max-width: 470px }
.leaf .note em { font-style: normal; font-family: var(--mono); color: var(--mint) }
.leaf .ready .space { flex: 1 }
.leaf .again { height: 52px; padding: 0; color: var(--soft); font-size: 15px; display: inline-flex; align-items: center; gap: 8px }
.leaf .again:hover { color: var(--ink) }
.leaf .facts { display: flex; gap: 22px; font-size: 14px; color: var(--quiet) }
.leaf .facts span { display: inline-flex; gap: 8px; align-items: center }
.leaf .facts span:before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--mint-deep) }

@media (prefers-reduced-motion: reduce) {
  .leaf *, .leaf *:before { animation-duration: 1ms !important; transition-duration: 1ms !important }
}
`

function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path d="M4 26C4 13 11 4 26 4c0 15-9 22-22 22Z" fill="#b9ecd41a" stroke="#b9ecd4" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M4 26C10 19 15 14 21 9" stroke="#b9ecd4" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function Plus() {
  return <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
}

function Cross() {
  return <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
}

function Tick() {
  return <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3 8.5 3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

const spans = ["1 hour", "1 day", "3 days"]
const dots = ["dot", "dot d1", "dot d2"]

type Attached = { name: string; size: string }

function sizeOf(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1048576) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / 1048576).toFixed(1)} MB`
}

function token(length: number) {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789-_"
  let out = ""
  for (let i = 0; i < length; i++) out += alphabet[Math.floor(Math.random() * alphabet.length)]
  return out
}

export default function HeroLeaf() {
  const [secret, setSecret] = useState(knob("secret", ""))
  const [phase, setPhase] = useState<"compose" | "locking" | "ready">(knob("phase", "compose", { options: ["compose", "ready"] }) === "ready" ? "ready" : "compose")
  const [span, setSpan] = useState(1)
  const [files, setFiles] = useState<Attached[]>([])
  const [over, setOver] = useState(false)
  const [copied, setCopied] = useState(false)
  const [moved, setMoved] = useState(false)
  const [link, setLink] = useState({ path: "https://securesend.invalid/s/q7Lm2xV9", key: "Rf3tY8wZpN0aJ5cHu2Kd4w" })
  const picker = useRef<HTMLInputElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const empty = secret.trim() === "" && files.length === 0

  function add(list: FileList | null) {
    if (!list) return
    const next = Array.from(list).map(file => ({ name: file.name, size: sizeOf(file.size) }))
    setFiles(current => [...current, ...next])
  }

  function drop(event: DragEvent) {
    event.preventDefault()
    setOver(false)
    if (phase === "compose") add(event.dataTransfer.files)
  }

  function create() {
    setMoved(true)
    setPhase("locking")
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      setLink({ path: `https://securesend.invalid/s/${token(8)}`, key: token(22) })
      setPhase("ready")
    }, 950)
  }

  async function copy() {
    try { await navigator.clipboard.writeText(`${link.path}#${link.key}`) } catch { /* the sample link stays on screen */ }
    setMoved(true)
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  function reset() {
    window.clearTimeout(timer.current)
    setSecret("")
    setFiles([])
    setCopied(false)
    setMoved(true)
    setPhase("compose")
  }

  return (
    <main className="leaf">
      <style data-name="look">{look}</style>
      <nav data-name="nav" className="nav">
        <a className="brand" href="#top"><Mark />SecureSend</a>
        <div className="links">
          <a href="#how">How it works</a>
          <a href="#security">Security</a>
          <a href="#integrations">Integrations</a>
          <a href="#self-host">Self-host</a>
        </div>
      </nav>

      <div data-name="hero" className="hero">
        <section data-name="words">
          <h1>Hand it over.<span>It opens once<i>.</i></span></h1>
          <p className="lede">Paste it or add a file. It is locked in this browser before anything is sent, and the link works one time. Free, with no account.</p>
          <p className="caveat">Anyone with the full link can open it, so send it somewhere only they will look.</p>
        </section>

        <section
          data-name="sheet"
          className={over ? "sheet over" : "sheet"}
          onDragOver={event => { event.preventDefault(); if (phase === "compose") setOver(true) }}
          onDragLeave={() => setOver(false)}
          onDrop={drop}
        >
          {phase === "ready" ? (
            <div className={moved ? "phase ready moved" : "phase ready"} key="ready">
              <h2>Your link is ready.</h2>
              <p>Opens once. Expires in {spans[span]} if nobody opens it.</p>
              <div className="well" data-name="link">{link.path}<em>#{link.key}</em></div>
              <div className="note">The part after <em>#</em> is the key. Your browser keeps it out of every request, so we only ever hold the locked copy.</div>
              <div className="space" />
              <div className="foot">
                <button data-name="again" className="again" onClick={reset}>Send another secret</button>
                <button data-name="copy" className={copied ? "go done" : "go"} onClick={copy}>
                  <span key={String(copied)} className={moved ? "" : "still"}>{copied ? <><Tick />Copied</> : "Copy link"}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className={`phase ${phase === "locking" ? "locking" : ""} ${moved ? "moved" : ""}`} key="compose">
              <textarea
                data-name="secret"
                aria-label="Paste a secret"
                placeholder="Paste a secret"
                spellCheck={false}
                value={secret}
                readOnly={phase === "locking"}
                onChange={event => setSecret(event.target.value)}
              />
              <div className="files" data-name="files">
                {files.map((file, index) => (
                  <span className="chip" key={`${file.name}-${index}`}>
                    {file.name}<small>{file.size}</small>
                    <button aria-label={`Remove ${file.name}`} disabled={phase === "locking"} onClick={() => setFiles(files.filter((_, at) => at !== index))}><Cross /></button>
                  </span>
                ))}
                <button data-name="add" className="add" disabled={phase === "locking"} onClick={() => picker.current?.click()}><i><Plus /></i>Add files</button>
                <input ref={picker} type="file" multiple hidden onChange={event => { add(event.target.files); event.target.value = "" }} />
              </div>
              <div className="rule"><b /></div>
              <div className="foot">
                <div className="expiry" data-name="expiry">
                  Expires in
                  <div className="choices" role="group" aria-label="Expires in">
                    {spans.map((label, index) => (
                      <button key={label} aria-pressed={span === index} disabled={phase === "locking"} onClick={() => setSpan(index)}>{label}</button>
                    ))}
                    <i className={dots[span]} />
                  </div>
                </div>
                <button data-name="create" className="go" disabled={empty || phase === "locking"} onClick={create}>
                  <span key={phase} className={moved ? "" : "still"}>{phase === "locking" ? "Locking it here" : "Create link"}</span>
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
