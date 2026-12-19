import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { useRef, useState, type DragEvent } from "react"
import { knob } from "spool"

export const size = { w: 1440, h: 900 }
export const states = {
  filled: { secret: "STRIPE_SECRET_KEY=sk_test_51Hq8fake2mXrLk9eVb7qPw" },
  ready: { phase: "ready" },
}

const look = `
.prism {
  --ground: #05090b;
  --slab: #0c1518;
  --seam: #172629;
  --rim: #1f3236;
  --ink: #f1f8f7;
  --soft: #9fb3b5;
  --quiet: #5f7578;
  --foam: #c6fcec;
  --sea: #7cf0da;
  --aqua: #3fcfcb;
  --deep: #2296b8;
  --ease: cubic-bezier(.2,.8,.2,1);
  --spring: cubic-bezier(.34,1.4,.5,1);
  --mono: "Geist Mono Variable", ui-monospace, monospace;
  position: relative;
  height: 900px;
  overflow: hidden;
  background: var(--ground);
  color: var(--ink);
  font: 450 16px/1.5 "Geist Variable", system-ui, sans-serif;
  letter-spacing: -.012em;
  color-scheme: dark;
}
.prism * { box-sizing: border-box }
.prism button, .prism textarea { font: inherit; color: inherit; letter-spacing: inherit; background: none; border: 0; padding: 0; margin: 0; outline: 0 }
.prism button { cursor: pointer; position: relative }
.prism button:focus-visible { outline: 2px solid var(--sea); outline-offset: 3px }
.prism button:disabled { cursor: default }

.prism .light { position: absolute; inset: 0; pointer-events: none }

.prism .nav { position: relative; height: 96px; padding: 0 112px; display: flex; align-items: center; justify-content: space-between }
.prism .brand { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 720; letter-spacing: -.045em; color: var(--ink); text-decoration: none }
.prism .links { display: flex; align-items: center; gap: 36px; font-size: 15px; font-weight: 500; color: var(--soft) }
.prism .links a { color: inherit; text-decoration: none; transition: color .2s }
.prism .links a:hover { color: var(--ink) }
.prism .links .pill {
  height: 40px; padding: 0 18px; display: inline-flex; align-items: center; border-radius: 12px; color: var(--ink);
  background: linear-gradient(180deg, #17282b, #0f1c1e);
  box-shadow: inset 0 1px 0 #ffffff1f, inset 0 0 0 1px #2a4246, 0 2px 0 #02070899;
  transition: filter .2s, transform .2s var(--ease);
}
.prism .links .pill:hover { filter: brightness(1.2); transform: translateY(-1px) }

.prism .top { position: relative; padding: 52px 112px 0; display: grid; grid-template-columns: 1fr 360px; align-items: end; gap: 48px }
.prism h1 { margin: 0; font-size: 132px; line-height: .94; font-weight: 740; letter-spacing: -.056em }
.prism h1 span {
  display: block;
  background: linear-gradient(100deg, var(--foam) 0%, var(--sea) 30%, var(--aqua) 58%, var(--deep) 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  padding-bottom: 8px;
}
.prism .say { padding-bottom: 22px }
.prism .say p { margin: 0; font-size: 18px; line-height: 1.55; color: var(--soft) }
.prism .say .caveat { margin-top: 18px; font-size: 15px; color: var(--quiet); display: flex; gap: 10px; align-items: baseline }
.prism .say .caveat:before { content: ""; flex: none; width: 8px; height: 8px; transform: rotate(45deg) translateY(-1px); background: var(--aqua) }

.prism .slab {
  position: absolute; left: 112px; right: 112px; top: 508px; height: 300px;
  display: grid; grid-template-columns: 1fr 236px 268px;
  border-radius: 28px; overflow: hidden; isolation: isolate;
  background: linear-gradient(180deg, #0f1a1d, #091113);
  box-shadow: inset 0 1px 0 #ffffff17, inset 0 0 0 1px var(--rim);
  transition: box-shadow .3s var(--ease);
}
.prism .slab.over { box-shadow: inset 0 1px 0 #ffffff17, inset 0 0 0 1.5px var(--sea) }
.prism .sweep { position: absolute; inset: 0; z-index: 2; pointer-events: none; transform: translateX(-100%); background: linear-gradient(100deg, transparent 0 30%, #7cf0da14 42%, #c6fcec2e 50%, #7cf0da14 58%, transparent 70%) }
.prism .locking .sweep { animation: prism-sweep 1.1s var(--ease) forwards }
@keyframes prism-sweep { to { transform: translateX(100%) } }

.prism .cell { position: relative; padding: 28px 32px; display: flex; flex-direction: column; min-width: 0 }
.prism .cell + .cell { box-shadow: inset 1px 0 0 var(--seam) }
.prism .enter { animation: prism-in .45s var(--ease) both }
@keyframes prism-in { from { opacity: 0; transform: translateY(10px) } }

.prism textarea {
  flex: 1; min-height: 0; width: 100%; resize: none;
  font: 450 19px/1.6 var(--mono); letter-spacing: -.02em; color: var(--ink); caret-color: var(--sea);
  transition: opacity .3s;
}
.prism textarea::placeholder { font: 640 34px/1.2 "Geist Variable", system-ui, sans-serif; letter-spacing: -.045em; color: #40575b }
.prism .locking textarea { opacity: .35 }
.prism .files { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 14px }
.prism .glass {
  height: 40px; padding: 0 16px; border-radius: 12px; display: inline-flex; align-items: center; gap: 9px;
  font-size: 15px; font-weight: 560; color: var(--ink);
  background: linear-gradient(180deg, #18292c, #101d1f);
  box-shadow: inset 0 1px 0 #ffffff1c, inset 0 0 0 1px #263e42, 0 2px 0 #020708;
  transition: filter .2s, transform .2s var(--ease), box-shadow .2s;
}
.prism .glass svg { color: var(--sea) }
.prism .glass:hover:enabled { filter: brightness(1.18) }
.prism .glass:active:enabled { transform: translateY(2px); box-shadow: inset 0 1px 0 #ffffff10, inset 0 0 0 1px #263e42, 0 0 0 #020708 }
.prism .glass:disabled { opacity: .45 }
.prism .file { height: 40px; padding: 0 6px 0 14px; border-radius: 12px; display: inline-flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 520; background: #0a2321; box-shadow: inset 0 0 0 1px #1e4a45; animation: prism-in .35s var(--ease) both }
.prism .file small { font: 450 12px var(--mono); color: var(--soft) }
.prism .file button { width: 28px; height: 28px; border-radius: 8px; display: grid; place-items: center; color: var(--soft); transition: background-color .2s, color .2s }
.prism .file button:hover { background: #ffffff10; color: var(--ink) }

.prism .label { font-size: 13px; font-weight: 600; color: var(--quiet); margin-bottom: 14px }
.prism .stops { position: relative; display: grid; gap: 6px }
.prism .stops button { height: 52px; border-radius: 14px; padding: 0 18px; text-align: left; font-size: 17px; font-weight: 600; color: var(--soft); transition: color .25s }
.prism .stops button:hover:enabled { color: var(--ink) }
.prism .stops button[aria-pressed=true] { color: var(--ink) }
.prism .stops button:disabled { color: var(--quiet) }
.prism .stops button[aria-pressed=true]:disabled { color: var(--soft) }
.prism .thumb {
  position: absolute; left: 0; right: 0; top: 0; height: 52px; border-radius: 14px; pointer-events: none;
  background: linear-gradient(180deg, #1c3739, #112426);
  box-shadow: inset 0 1px 0 #b4fff050, inset 0 0 0 1px #2c5355, 0 3px 0 #02080a;
  transition: transform .45s var(--spring);
}
.prism .thumb:after { content: ""; position: absolute; right: 18px; top: 21px; width: 10px; height: 10px; transform: rotate(45deg); background: linear-gradient(135deg, var(--foam), var(--aqua)) }
.prism .thumb.t1 { transform: translateY(58px) }
.prism .thumb.t2 { transform: translateY(116px) }

.prism .facts { display: grid; gap: 14px; font-size: 15px; color: var(--soft) }
.prism .facts b { display: block; font-size: 22px; font-weight: 680; letter-spacing: -.035em; color: var(--ink) }
.prism .cell .push { flex: 1 }

.prism .capcell { padding: 18px 18px 24px }
.prism .cap {
  flex: 1; width: 100%; border-radius: 22px; padding: 24px; overflow: hidden;
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; text-align: left;
  color: #032429;
  background: linear-gradient(155deg, #d4fff3 0%, var(--sea) 30%, var(--aqua) 62%, var(--deep) 100%);
  box-shadow: inset 0 2px 0 #ffffffd0, inset 0 -3px 0 #1a7c95, inset 1px 0 0 #ffffff70, 0 6px 0 #0b4b5d;
  transition: transform .18s var(--ease), box-shadow .18s var(--ease), filter .25s, background .3s;
}
.prism .cap:before { content: ""; position: absolute; inset: 0; background: linear-gradient(118deg, #ffffff47 0 34%, transparent 34.4% 70%, #00395010 70.4%); pointer-events: none; transition: opacity .3s }
.prism .cap:hover:enabled { filter: brightness(1.06) saturate(1.05) }
.prism .cap:active:enabled { transform: translateY(5px); box-shadow: inset 0 2px 0 #ffffffb0, inset 0 -2px 0 #1a7c95, inset 1px 0 0 #ffffff60, 0 1px 0 #0b4b5d }
.prism .cap:disabled { color: #4b6266; background: linear-gradient(155deg, #1b2c2f, #0f1a1c); box-shadow: inset 0 1px 0 #ffffff17, inset 0 0 0 1px #213538, 0 6px 0 #050c0e }
.prism .cap:disabled:before { opacity: .18 }
.prism .cap.copied { color: var(--foam); background: linear-gradient(155deg, #18514f, #0e3436 60%, #0b2a35); box-shadow: inset 0 2px 0 #7cf0da66, inset 0 0 0 1px #2c6b66, 0 2px 0 #051a1c; transform: translateY(4px) }
.prism .cap.copied:before { opacity: .25 }
.prism .cap.busy { transform: translateY(5px); box-shadow: inset 0 2px 0 #ffffffb0, inset 0 -2px 0 #1a7c95, 0 1px 0 #0b4b5d }
.prism .cap span { position: relative; display: block; animation: prism-in .35s var(--ease) both }
.prism .cap span.still { animation: none }
.prism .cap .word { font-size: 28px; line-height: 1.05; font-weight: 720; letter-spacing: -.045em }

.prism .ready .tag { font-size: 13px; font-weight: 600; color: var(--quiet) }
.prism .ready .url { margin-top: 14px; font: 500 21px/1.55 var(--mono); letter-spacing: -.03em; color: var(--ink); word-break: break-all }
.prism .ready .url em { font-style: normal; color: var(--sea) }
.prism .ready .note { font-size: 15px; color: var(--soft); max-width: 560px }
.prism .ready .note em { font-style: normal; font-family: var(--mono); color: var(--sea) }

@media (prefers-reduced-motion: reduce) {
  .prism *, .prism *:before, .prism *:after { animation-duration: 1ms !important; transition-duration: 1ms !important }
}
`

function Mark() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M15 2 2 27l13-8Z" fill="#c6fcec" />
      <path d="M15 2 28 27l-13-8Z" fill="#3fcfcb" />
      <path d="M2 27h26l-13-8Z" fill="#2296b8" />
    </svg>
  )
}

function Plus() {
  return <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
}

function Cross() {
  return <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
}

function Arrow() {
  return <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true"><path d="M9 25 25 9M12 9h13v13" stroke="currentColor" strokeWidth="3" strokeLinecap="square" /></svg>
}

function Copy() {
  return <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true"><path d="M12 12h15v15H12z" stroke="currentColor" strokeWidth="2.6" /><path d="M22 7H7v15" stroke="currentColor" strokeWidth="2.6" /></svg>
}

function Tick() {
  return <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true"><path d="m7 18 7 7L28 10" stroke="currentColor" strokeWidth="3" strokeLinecap="square" /></svg>
}

function Light() {
  return (
    <svg className="light" width="1440" height="900" viewBox="0 0 1440 900" aria-hidden="true">
      <path d="M1440 0H860l580 520Z" fill="#7cf0da" fillOpacity=".035" />
      <path d="M1440 0h-300l300 300Z" fill="#3fcfcb" fillOpacity=".04" />
    </svg>
  )
}

const spans = ["1 hour", "1 day", "3 days"]
const thumbs = ["thumb", "thumb t1", "thumb t2"]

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

export default function HeroPrism() {
  const [secret, setSecret] = useState(knob("secret", ""))
  const [phase, setPhase] = useState<"compose" | "locking" | "ready">(knob("phase", "compose", { options: ["compose", "ready"] }) === "ready" ? "ready" : "compose")
  const [span, setSpan] = useState(1)
  const [files, setFiles] = useState<Attached[]>([])
  const [over, setOver] = useState(false)
  const [copied, setCopied] = useState(false)
  const [moved, setMoved] = useState(false)
  const [link, setLink] = useState({ path: "https://securesend.invalid/s/Hk4vP2wQ", key: "Tn8sYq3LmZ0cWa7Rd5Fe2g" })
  const picker = useRef<HTMLInputElement>(null)
  const timer = useRef<number | undefined>(undefined)
  const empty = secret.trim() === "" && files.length === 0
  const locking = phase === "locking"
  const ready = phase === "ready"
  const enter = moved ? "enter" : ""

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

  function press() {
    setMoved(true)
    window.clearTimeout(timer.current)
    if (ready) {
      navigator.clipboard.writeText(`${link.path}#${link.key}`).catch(() => undefined)
      setCopied(true)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
      return
    }
    setPhase("locking")
    timer.current = window.setTimeout(() => {
      setLink({ path: `https://securesend.invalid/s/${token(8)}`, key: token(22) })
      setPhase("ready")
    }, 1100)
  }

  function reset() {
    window.clearTimeout(timer.current)
    setMoved(true)
    setSecret("")
    setFiles([])
    setCopied(false)
    setPhase("compose")
  }

  const capLabel = ready ? (copied ? "Copied" : "Copy link") : locking ? "Locking" : "Create link"

  return (
    <main className="prism">
      <style data-name="look">{look}</style>
      <Light />
      <nav data-name="nav" className="nav">
        <a className="brand" href="#top"><Mark />SecureSend</a>
        <div className="links">
          <a href="#how">How it works</a>
          <a href="#security">Security</a>
          <a href="#integrations">Integrations</a>
          <a className="pill" href="#self-host">Self-host</a>
        </div>
      </nav>

      <header data-name="top" className="top">
        <h1>One link.<span>Opens once.</span></h1>
        <div className="say">
          <p>Paste a secret or add files. Your browser locks it before anything is sent, and the link works one time. Free, no account.</p>
          <p className="caveat">Anyone with the full link can open it.</p>
        </div>
      </header>

      <section
        data-name="slab"
        className={`slab ${phase} ${over ? "over" : ""}`}
        onDragOver={event => { event.preventDefault(); if (phase === "compose") setOver(true) }}
        onDragLeave={() => setOver(false)}
        onDrop={drop}
      >
        <i className="sweep" />
        {ready ? (
          <div className={`cell ready ${enter}`} key="link" data-name="link">
            <div className="tag">Your link</div>
            <div className="url">{link.path}<em>#{link.key}</em></div>
            <div className="push" />
            <div className="note">Everything after <em>#</em> is the key. Browsers never send it to a server, so we hold only the locked copy.</div>
          </div>
        ) : (
          <div className={`cell ${enter}`} key="write" data-name="write">
            <textarea
              data-name="secret"
              aria-label="Paste a secret"
              placeholder="Paste a secret"
              spellCheck={false}
              value={secret}
              readOnly={locking}
              onChange={event => setSecret(event.target.value)}
            />
            <div className="files">
              <button data-name="add" className="glass" disabled={locking} onClick={() => picker.current?.click()}><Plus />Add files</button>
              {files.map((file, index) => (
                <span className="file" key={`${file.name}-${index}`}>
                  {file.name}<small>{file.size}</small>
                  <button aria-label={`Remove ${file.name}`} disabled={locking} onClick={() => setFiles(files.filter((_, at) => at !== index))}><Cross /></button>
                </span>
              ))}
              <input ref={picker} type="file" multiple hidden onChange={event => { add(event.target.files); event.target.value = "" }} />
            </div>
          </div>
        )}

        {ready ? (
          <div className={`cell ${enter}`} key="facts" data-name="facts">
            <div className="facts">
              <div><b>Opens once</b>Then the link stops working.</div>
              <div><b>Lasts {spans[span]}</b>Unless it is opened first.</div>
            </div>
            <div className="push" />
            <button data-name="again" className="glass" onClick={reset}><Plus />New secret</button>
          </div>
        ) : (
          <div className={`cell ${enter}`} key="expiry" data-name="expiry">
            <div className="label">Expires in</div>
            <div className="stops" role="group" aria-label="Expires in">
              <i className={thumbs[span]} />
              {spans.map((label, index) => (
                <button key={label} aria-pressed={span === index} disabled={locking} onClick={() => setSpan(index)}>{label}</button>
              ))}
            </div>
          </div>
        )}

        <div className="cell capcell">
          <button
            data-name="cap"
            className={`cap ${copied ? "copied" : ""} ${locking ? "busy" : ""}`}
            disabled={!ready && (empty || locking)}
            onClick={press}
          >
            <span key={`icon-${ready}-${copied}`} className={moved ? "" : "still"}>{ready ? (copied ? <Tick /> : <Copy />) : <Arrow />}</span>
            <span key={capLabel} className={moved ? "word" : "word still"}>{capLabel}</span>
          </button>
        </div>
      </section>
    </main>
  )
}
