import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useEffect, useRef, useState, type DragEvent } from "react"
import { knob } from "spool"

export const size = { w: 1440, h: 900 }

export const states = {
  written: { secret: "DATABASE_URL=postgres://deploy:Vq8r2Lm4@db.internal:5432/orders\nREDIS_PASSWORD=pale-orbit-41-crane" },
  sent: { secret: "DATABASE_URL=postgres://deploy:Vq8r2Lm4@db.internal:5432/orders\nREDIS_PASSWORD=pale-orbit-41-crane", stage: "sent" },
}

const surface = `
.veil {
  --ink: #e7f2ef;
  --muted: #8b9f9b;
  --faint: #5c706c;
  --teal: #46dcc2;
  --glint: #c8fff4;
  --ease: cubic-bezier(.22,.8,.24,1);
  position: relative;
  width: 1440px;
  height: 900px;
  overflow: hidden;
  background: #040808;
  color: var(--ink);
  font: 420 16px/1.5 "Geist Variable", system-ui, sans-serif;
  letter-spacing: -.012em;
  color-scheme: dark;
}
.veil * { box-sizing: border-box }
.veil button, .veil textarea { font: inherit; letter-spacing: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; outline: 0 }
.veil button { cursor: pointer; transition: color .2s, background-color .2s, border-color .2s, opacity .2s, transform .18s var(--ease) }
.veil button:focus-visible, .veil a:focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; border-radius: 6px }
.veil .field { position: absolute; inset: 0; width: 1440px; height: 900px; display: block }

.veil .nav { position: absolute; top: 0; left: 0; right: 0; height: 96px; padding: 0 72px; display: flex; align-items: center; justify-content: space-between }
.veil .brand { display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 560; letter-spacing: -.035em; color: var(--ink); text-decoration: none }
.veil .links { display: flex; gap: 36px; font: 450 13px/1 "Geist Mono Variable", ui-monospace, monospace; letter-spacing: -.01em }
.veil .links a { color: var(--muted); text-decoration: none; transition: color .2s }
.veil .links a:hover { color: var(--ink) }

.veil .words { position: absolute; left: 72px; top: 232px; width: 560px }
.veil h1 { margin: 0; font-size: 78px; line-height: 76px; font-weight: 540; letter-spacing: -.058em }
.veil h1 span { color: var(--teal) }
.veil .lede { margin: 34px 0 0; width: 430px; font-size: 18px; line-height: 28px; color: var(--muted); letter-spacing: -.018em }
.veil .foot { position: absolute; left: 72px; top: 812px; font: 450 13px/20px "Geist Mono Variable", ui-monospace, monospace; color: var(--faint); letter-spacing: -.01em }

.veil .pad {
  position: absolute; left: 716px; width: 652px; top: 206px; height: 468px;
  border-radius: 14px; border: 1px solid #46dcc21f; background: #030707eb;
  display: flex; flex-direction: column;
  transition: top .7s var(--ease), height .7s var(--ease), border-color .3s;
}
.veil .pad:focus-within, .veil .pad.drop { border-color: #46dcc252 }
.veil .pad.sent { top: 350px; height: 180px; border-color: #46dcc23d }
.veil .write { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column }
.veil textarea, .veil .cipher {
  flex: 1; min-height: 0; resize: none; padding: 32px 34px 12px;
  font: 440 17px/28px "Geist Mono Variable", ui-monospace, monospace; letter-spacing: -.015em;
  white-space: pre-wrap; word-break: break-all; caret-color: var(--teal);
}
.veil textarea::placeholder { color: var(--faint) }
.veil .cipher { position: absolute; inset: 0; overflow: hidden; pointer-events: none; color: var(--ink) }
.veil .cipher .lit { color: var(--glint) }
.veil .cipher .shut { color: #2d7d70 }
.veil .hidden { visibility: hidden }
.veil .files { display: flex; flex-direction: column; padding: 0 22px 14px }
.veil .file { display: flex; align-items: center; gap: 12px; height: 38px; padding: 0 6px 0 12px; border-top: 1px solid #ffffff0a; font: 450 14px/1 "Geist Mono Variable", ui-monospace, monospace; color: #c4d6d2; animation: veil-in .34s var(--ease) both }
.veil .file small { flex: 1; color: var(--faint); font-size: 13px }
.veil .file button { width: 26px; height: 26px; border-radius: 6px; display: grid; place-items: center; color: var(--faint) }
.veil .file button:hover { color: var(--ink); background: #ffffff0f }

.veil .bar { position: relative; height: 72px; flex: none; display: flex; align-items: center; gap: 6px; padding: 0 14px 0 20px; border-top: 1px solid #ffffff0b }
.veil .quiet { height: 40px; padding: 0 12px; border-radius: 8px; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: #b5c8c4 }
.veil .quiet:hover, .veil .quiet[aria-expanded=true] { background: #ffffff0b; color: var(--ink) }
.veil .quiet:active { transform: scale(.97) }
.veil .quiet b { font-weight: 500; color: var(--ink) }
.veil .spacer { flex: 1 }
.veil .menu { position: absolute; left: 140px; bottom: 64px; width: 200px; padding: 6px; border-radius: 10px; background: #0b1514; border: 1px solid #46dcc229; animation: veil-up .22s var(--ease) both }
.veil .menu button { width: 100%; height: 38px; padding: 0 12px; border-radius: 6px; display: flex; align-items: center; justify-content: space-between; font-size: 14px; color: #b5c8c4 }
.veil .menu button:hover { background: #ffffff0b; color: var(--ink) }
.veil .menu button[aria-checked=true] { color: var(--teal) }
.veil .go { height: 44px; padding: 0 20px; border-radius: 8px; background: var(--teal); color: #02201b; font-size: 15px; font-weight: 600; letter-spacing: -.02em; display: inline-flex; align-items: center; justify-content: center; gap: 10px }
.veil .go:hover:enabled { background: #6ae9d3 }
.veil .go:active:enabled { transform: scale(.97) }
.veil .go:disabled { background: #ffffff0a; color: var(--faint); cursor: default }
.veil .go.done { background: #0e2e29; color: var(--glint) }

.veil .result { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 30px 16px 16px 34px; animation: veil-in .5s .22s var(--ease) both }
.veil .url { font: 450 18px/28px "Geist Mono Variable", ui-monospace, monospace; letter-spacing: -.02em; white-space: nowrap }
.veil .url span { color: var(--teal) }
.veil .facts { margin-top: 8px; font-size: 14px; color: var(--muted) }
.veil .actions { display: flex; align-items: center; gap: 8px; justify-content: flex-end }
.veil .actions .go { min-width: 124px }

@keyframes veil-in { from { opacity: 0; transform: translateY(4px) } }
@keyframes veil-up { from { opacity: 0; transform: translateY(6px) scale(.98) } }
@media (prefers-reduced-motion: reduce) {
  .veil *, .veil *:before { transition: none !important; animation: none !important }
}
`

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"

type Rect = { x: number; y: number; w: number; h: number }

function distance(x: number, y: number, r: Rect) {
  const dx = Math.max(r.x - x, 0, x - r.x - r.w)
  const dy = Math.max(r.y - y, 0, y - r.y - r.h)
  return dx === 0 && dy === 0 ? -1 : Math.hypot(dx, dy)
}

function scramble(text: string, upto: number) {
  return Array.from(text).map((char, index) => {
    if (char === "\n" || char === " ") return { char, tone: "" }
    if (index >= upto) return { char, tone: "" }
    const glyph = alphabet[(char.charCodeAt(0) * 7 + index * 13) % 64] ?? "x"
    return { char: glyph, tone: index > upto - 10 ? "lit" : "shut" }
  })
}

function Mark() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <rect x="0" y="0" width="6" height="6" rx="1.5" fill="#46dcc2" fillOpacity=".25" />
      <rect x="8" y="0" width="6" height="6" rx="1.5" fill="#46dcc2" fillOpacity=".5" />
      <rect x="16" y="0" width="6" height="6" rx="1.5" fill="#46dcc2" />
      <rect x="0" y="8" width="6" height="6" rx="1.5" fill="#46dcc2" fillOpacity=".5" />
      <rect x="8" y="8" width="6" height="6" rx="1.5" fill="#46dcc2" />
      <rect x="16" y="8" width="6" height="6" rx="1.5" fill="#46dcc2" fillOpacity=".5" />
      <rect x="0" y="16" width="6" height="6" rx="1.5" fill="#46dcc2" />
      <rect x="8" y="16" width="6" height="6" rx="1.5" fill="#46dcc2" fillOpacity=".5" />
      <rect x="16" y="16" width="6" height="6" rx="1.5" fill="#46dcc2" fillOpacity=".25" />
    </svg>
  )
}

const samples = [
  { name: "staging.env", size: "2 KB" },
  { name: "deploy-key.pem", size: "3 KB" },
  { name: "contract-signed.pdf", size: "184 KB" },
]
const choices = ["1 hour", "24 hours", "3 days"]
const link = { base: "https://securesend.invalid/s/r4Tq8Lm", key: "#Kx2vN9pWfQ7eB3hZ" }

export default function Veil() {
  const [secret, setSecret] = useState(knob("secret", ""))
  const [stage, setStage] = useState(knob("stage", "compose", { options: ["compose", "sent"] }))
  const [files, setFiles] = useState<{ name: string; size: string }[]>([])
  const [expiry, setExpiry] = useState(1)
  const [menu, setMenu] = useState(false)
  const [copied, setCopied] = useState(false)
  const [drop, setDrop] = useState(false)
  const [upto, setUpto] = useState(0)

  const canvas = useRef<HTMLCanvasElement>(null)
  const pad = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  const field = useRef({
    heat: new Float32Array(6000),
    glyph: Uint8Array.from({ length: 6000 }, () => Math.floor(Math.random() * 64)),
    grain: Float32Array.from({ length: 6000 }, () => 0.55 + Math.random() * 0.9),
    weave: 0,
    weaveTo: 0,
    wave: -1,
    until: 0,
    raf: 0,
    last: 0,
    ctx: null as CanvasRenderingContext2D | null,
  })

  const ready = secret.trim().length > 0 || files.length > 0
  const sent = stage === "sent"
  const locking = stage === "locking"
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

  function box(): Rect {
    const el = pad.current
    return el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : { x: 0, y: 0, w: 0, h: 0 }
  }

  function draw() {
    const f = field.current
    const ctx = f.ctx
    if (!ctx) return
    const r = box()
    const reach = 110 + 170 * f.weave
    const lift = 0.45 + 0.55 * f.weave
    const dots = Array.from({ length: 16 }, () => new Path2D())
    const lit: number[] = []
    const type: number[] = []
    ctx.clearRect(0, 0, size.w, size.h)
    for (let i = 0; i < 6000; i++) {
      const x = (i % 120) * 12 + 6
      const y = Math.floor(i / 120) * 18 + 9
      const d = distance(x, y, r)
      if (d < 0) continue
      if ((f.heat[i] ?? 0) > 0) {
        lit.push(i)
        continue
      }
      const near = Math.exp(-d / reach)
      const grain = f.grain[i] ?? 1
      let a = (0.06 + 0.62 * near * lift) * grain
      if (x < 660 && y > 200 && y < 640) a *= 0.35
      if (y < 100 || (x < 560 && y > 790)) a *= 0.3
      const band = Math.exp(-((d / (46 + 70 * f.weave)) ** 2))
      if ((grain - 0.55) / 0.9 < band * f.weave * 0.6 && y > 100) {
        type.push(i)
        continue
      }
      dots[Math.min(15, Math.floor(a * 16))]?.rect(x - 0.9, y - 0.9, 1.8, 1.8)
    }
    dots.forEach((path, level) => {
      ctx.fillStyle = `rgba(70, 220, 194, ${(level + 0.5) / 16})`
      ctx.fill(path)
    })
    ctx.font = `500 11px "Geist Mono Variable", ui-monospace, monospace`
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillStyle = "#46dcc2"
    for (const i of type) {
      const x = (i % 120) * 12 + 6
      const y = Math.floor(i / 120) * 18 + 9
      const band = Math.exp(-((distance(x, y, r) / (46 + 70 * f.weave)) ** 2))
      ctx.globalAlpha = (0.1 + 0.42 * band) * (x < 660 && y > 200 && y < 640 ? 0.4 : 1)
      ctx.fillText(alphabet[f.glyph[i] ?? 0] ?? "", x, y)
    }
    for (const i of lit) {
      const heat = f.heat[i] ?? 0
      const x = (i % 120) * 12 + 6
      const y = Math.floor(i / 120) * 18 + 9
      ctx.globalAlpha = Math.min(1, 0.1 + (heat - 0.15) * (x < 660 && y > 200 && y < 640 ? 0.6 : 1.1))
      ctx.fillStyle = heat > 0.6 ? "#c8fff4" : "#46dcc2"
      ctx.fillText(alphabet[f.glyph[i] ?? 0] ?? "", x, y)
    }
    ctx.globalAlpha = 1
  }

  function step(now: number) {
    const f = field.current
    const dt = Math.min(now - f.last, 48)
    f.last = now
    const fade = Math.exp(-dt / 480)
    let active = false
    for (let i = 0; i < 6000; i++) {
      const heat = f.heat[i] ?? 0
      if (heat <= 0) continue
      const next = heat * fade
      f.heat[i] = next > 0.15 ? next : 0
      if (Math.random() < 0.06) f.glyph[i] = Math.floor(Math.random() * 64)
      active = true
    }
    f.weave += (f.weaveTo - f.weave) * (1 - Math.exp(-dt / 320))
    if (Math.abs(f.weaveTo - f.weave) < 0.03) f.weave = f.weaveTo
    if (f.wave >= 0) {
      const from = f.wave
      f.wave += dt * 0.5
      const r = box()
      for (let i = 0; i < 6000; i++) {
        const x = (i % 120) * 12 + 6
        const y = Math.floor(i / 120) * 18 + 9
        if (y < 100 || (x < 660 && y > 200 && y < 640) || (x < 560 && y > 790)) continue
        const d = distance(x, y, r)
        if (d >= from && d < f.wave && Math.random() < 0.65 * (1 - d / 340)) {
          f.heat[i] = 0.7 + Math.random() * 0.3
          f.glyph[i] = Math.floor(Math.random() * 64)
        }
      }
      if (f.wave > 340) f.wave = -1
      active = true
    }
    draw()
    if (active || now < f.until || f.weave !== f.weaveTo) f.raf = requestAnimationFrame(step)
    else f.raf = 0
  }

  function kick(ms: number) {
    const f = field.current
    f.until = Math.max(f.until, performance.now() + ms)
    if (still) {
      f.heat.fill(0)
      f.wave = -1
      f.weave = f.weaveTo
      requestAnimationFrame(draw)
      return
    }
    if (f.raf) return
    f.last = performance.now()
    f.raf = requestAnimationFrame(step)
  }

  function ignite(count: number) {
    const f = field.current
    const r = box()
    for (let k = 0; k < count; k++) {
      for (let tries = 0; tries < 8; tries++) {
        const x = r.x - 170 + Math.random() * (r.w + 340)
        const y = r.y - 170 + Math.random() * (r.h + 340)
        const d = distance(x, y, r)
        if (d < 0 || d > 170 || x < 0 || x >= size.w || y < 100 || y >= size.h || (x < 660 && y > 200 && y < 640)) continue
        const i = Math.floor(y / 18) * 120 + Math.floor(x / 12)
        f.heat[i] = 0.6 + Math.random() * 0.4
        f.glyph[i] = Math.floor(Math.random() * 64)
        break
      }
    }
  }

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    el.width = Math.round(size.w * dpr)
    el.height = Math.round(size.h * dpr)
    const ctx = el.getContext("2d")
    if (!ctx) return
    ctx.scale(dpr, dpr)
    const f = field.current
    f.ctx = ctx
    f.weaveTo = Math.min(1, secret.length / 140 + files.length * 0.3)
    f.weave = f.weaveTo
    draw()
    document.fonts?.load(`11px "Geist Mono Variable"`).then(draw).catch(() => undefined)
    return () => cancelAnimationFrame(f.raf)
  }, [])

  useEffect(() => {
    field.current.weaveTo = Math.min(1, secret.length / 140 + files.length * 0.3)
    kick(sent ? 760 : 0)
  }, [secret, files, sent])

  function type(text: string) {
    const added = text.length - secret.length
    setSecret(text)
    if (added > 0 && !still) ignite(Math.min(added, 40) * 8)
  }

  function attach() {
    const next = samples.find(sample => !files.some(file => file.name === sample.name))
    if (!next) return
    setFiles([...files, next])
    if (!still) ignite(60)
  }

  function dropped(event: DragEvent) {
    event.preventDefault()
    setDrop(false)
    const list = Array.from(event.dataTransfer.files).map(file => ({ name: file.name, size: `${Math.max(1, Math.round(file.size / 1024))} KB` }))
    if (list.length) setFiles([...files, ...list])
  }

  function create() {
    if (!ready || locking) return
    setMenu(false)
    setStage("locking")
    if (still) {
      setStage("sent")
      return
    }
    field.current.wave = 0
    kick(0)
    const total = secret.length + 10
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 820)
      setUpto(Math.round(t * total))
      if (t < 1) requestAnimationFrame(tick)
      else window.setTimeout(() => setStage("sent"), 140)
    }
    requestAnimationFrame(tick)
  }

  function copy() {
    navigator.clipboard?.writeText(link.base + link.key).catch(() => undefined)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  function reset() {
    setSecret("")
    setFiles([])
    setCopied(false)
    setUpto(0)
    setStage("compose")
    window.setTimeout(() => area.current?.focus(), 80)
  }

  const count = secret.length
  const summary = [count > 0 ? `${count} characters` : "", files.length === 1 ? "1 file" : files.length > 1 ? `${files.length} files` : ""].filter(Boolean).join(" and ")

  return (
    <main className="veil" onClick={() => menu && setMenu(false)}>
      <style>{surface}</style>
      <canvas ref={canvas} className="field" data-name="field" aria-hidden="true" />

      <header className="nav" data-name="nav">
        <a className="brand" href="#top"><Mark />SecureSend</a>
        <nav className="links">
          <a href="#integrations">Integrations</a>
          <a href="#security">Security</a>
          <a href="#self-host">Self-host</a>
        </nav>
      </header>

      <section className="words" data-name="words">
        <h1>Paste it.<br />Send one link.<br /><span>It opens once.</span></h1>
        <p className="lede">Your browser locks it before anything leaves this tab. The link opens one time, for whoever has it first.</p>
      </section>

      <div
        ref={pad}
        data-name="pad"
        className={`pad ${sent ? "sent" : ""} ${drop ? "drop" : ""}`}
        onDragOver={event => { event.preventDefault(); setDrop(true) }}
        onDragLeave={() => setDrop(false)}
        onDrop={dropped}
      >
        {sent ? (
          <div className="result" data-name="result">
            <div>
              <div className="url">{link.base}<span>{link.key}</span></div>
              <div className="facts">Locked {summary || "and sent"}. Opens once, expires in {choices[expiry]}.</div>
            </div>
            <div className="actions">
              <button data-name="again" className="quiet" onClick={reset}>Send another</button>
              <button data-name="copy" className={`go ${copied ? "done" : ""}`} onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
            </div>
          </div>
        ) : (
          <>
            <div className="write">
              <textarea
                ref={area}
                data-name="secret"
                className={locking ? "hidden" : ""}
                aria-label="Paste a secret"
                placeholder="Paste a secret"
                spellCheck={false}
                autoComplete="off"
                value={secret}
                readOnly={locking}
                onChange={event => type(event.target.value)}
              />
              {locking && (
                <div className="cipher" aria-hidden="true">
                  {scramble(secret, upto).map((part, index) => <span key={index} className={part.tone}>{part.char}</span>)}
                </div>
              )}
              {files.length > 0 && (
                <div className="files">
                  {files.map(file => (
                    <div className="file" key={file.name}>
                      {file.name}<small>{file.size}</small>
                      <button aria-label={`Remove ${file.name}`} disabled={locking} onClick={() => setFiles(files.filter(other => other !== file))}>
                        <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" /></svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="bar">
              <button data-name="attach" className="quiet" onClick={attach}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M8 3v10M3 8h10" /></svg>
                Add files
              </button>
              <button data-name="expiry" className="quiet" aria-haspopup="menu" aria-expanded={menu} onClick={event => { event.stopPropagation(); setMenu(!menu) }}>
                Expires in <b>{choices[expiry]}</b>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg>
              </button>
              {menu && (
                <div className="menu" role="menu" data-name="menu">
                  {choices.map((choice, index) => (
                    <button key={choice} role="menuitemradio" aria-checked={expiry === index} onClick={() => { setExpiry(index); setMenu(false) }}>
                      {choice}
                      {expiry === index && <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m3 7.5 2.5 2.5L11 4.5" /></svg>}
                    </button>
                  ))}
                </div>
              )}
              <span className="spacer" />
              <button data-name="create" className="go" disabled={!ready || locking} onClick={create}>{locking ? "Locking" : "Create link"}</button>
            </div>
          </>
        )}
      </div>

      <p className="foot" data-name="foot">Anyone with the full link can open it. Free, no account.</p>
    </main>
  )
}
