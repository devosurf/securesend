import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useEffect, useRef, useState, type DragEvent } from "react"
import { knob } from "spool"

export const size = { w: 1440, h: 900 }

export const states = {
  written: { secret: "DATABASE_URL=postgres://deploy:Vq8r2Lm4@db.internal:5432/orders" },
  sent: { secret: "DATABASE_URL=postgres://deploy:Vq8r2Lm4@db.internal:5432/orders", stage: "sent" },
}

const surface = `
.aperture {
  --ink: #eaf4f2;
  --muted: #8ea2a0;
  --faint: #5f7472;
  --teal: #5fe8d4;
  --deep: #062c28;
  --ease: cubic-bezier(.2,.8,.2,1);
  position: relative;
  width: 1440px;
  height: 900px;
  overflow: hidden;
  background: #030606;
  color: var(--ink);
  font: 420 16px/1.5 "Geist Variable", system-ui, sans-serif;
  letter-spacing: -.011em;
  color-scheme: dark;
}
.aperture * { box-sizing: border-box }
.aperture button, .aperture textarea { font: inherit; letter-spacing: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; outline: 0 }
.aperture button { cursor: pointer; transition: color .2s, background-color .2s, opacity .2s, transform .18s var(--ease) }
.aperture button:focus-visible, .aperture a:focus-visible { outline: 2px solid var(--teal); outline-offset: 3px; border-radius: 8px }
.aperture .lens { position: absolute; inset: 0; width: 1440px; height: 900px; display: block }

.aperture .nav { position: absolute; top: 0; left: 0; right: 0; height: 88px; padding: 0 48px; display: flex; align-items: center; justify-content: space-between }
.aperture .brand { display: flex; align-items: center; gap: 11px; font-size: 17px; font-weight: 600; letter-spacing: -.035em; color: var(--ink); text-decoration: none }
.aperture .links { display: flex; gap: 34px; font-size: 14px }
.aperture .links a { color: var(--muted); text-decoration: none; transition: color .2s }
.aperture .links a:hover { color: var(--ink) }

.aperture .hero { position: absolute; top: 146px; left: 0; right: 0; text-align: center }
.aperture h1 { margin: 0; font-size: 66px; line-height: 66px; font-weight: 570; letter-spacing: -.052em }
.aperture .lede { margin: 22px auto 0; width: 540px; font-size: 17px; line-height: 26px; color: var(--muted); letter-spacing: -.015em }

.aperture .composer {
  position: absolute; left: 420px; width: 600px; top: 410px; height: 276px;
  border-radius: 22px;
  background: #050b0bd9;
  display: flex; flex-direction: column;
  transition: top .62s var(--ease), height .62s var(--ease);
}
.aperture .composer.sent { top: 470px; height: 156px }
.aperture .composer.drop { background: #071413e6 }
.aperture .write { position: relative; flex: 1; min-height: 0; display: flex; flex-direction: column }
.aperture textarea {
  flex: 1; resize: none; padding: 24px 26px 8px; min-height: 0;
  font: 430 15px/24px "Geist Mono Variable", ui-monospace, monospace; letter-spacing: -.01em;
  caret-color: var(--teal); word-break: break-all;
  transition: color .45s var(--ease), opacity .45s var(--ease);
}
.aperture textarea::placeholder { color: var(--faint); font-family: "Geist Variable", system-ui, sans-serif; font-size: 16px; letter-spacing: -.012em }
.aperture .locking textarea { color: transparent; text-shadow: 0 0 0 #5fe8d400 }
.aperture .files { display: flex; gap: 8px; padding: 0 22px 12px; flex-wrap: wrap }
.aperture .file { display: inline-flex; align-items: center; gap: 8px; height: 30px; padding: 0 6px 0 12px; border-radius: 9px; background: #0d1a19; font: 450 13px/1 "Geist Mono Variable", ui-monospace, monospace; color: #c8d9d6; animation: ap-in .32s var(--ease) both }
.aperture .file small { color: var(--faint); font-size: 12px }
.aperture .file button { width: 20px; height: 20px; border-radius: 6px; display: grid; place-items: center; color: var(--faint) }
.aperture .file button:hover { color: var(--ink); background: #ffffff10 }

.aperture .bar { height: 64px; flex: none; display: flex; align-items: center; gap: 10px; padding: 0 12px 0 14px; border-top: 1px solid #ffffff0c }
.aperture .ghost { height: 36px; padding: 0 12px; border-radius: 10px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; color: #b9cbc8 }
.aperture .ghost:hover { background: #ffffff0b; color: var(--ink) }
.aperture .ghost:active { transform: scale(.97) }
.aperture .expiry { position: relative; display: grid; grid-template-columns: repeat(3, 76px); height: 36px; padding: 3px; border-radius: 11px; background: #ffffff07; isolation: isolate }
.aperture .thumb { position: absolute; z-index: -1; top: 3px; left: 3px; width: 76px; height: 30px; border-radius: 8px; background: #11302c; box-shadow: inset 0 0 0 1px #5fe8d424; transition: translate .4s var(--ease) }
.aperture .expiry button { font-size: 13px; color: var(--muted); border-radius: 8px }
.aperture .expiry button:hover { color: var(--ink) }
.aperture .expiry button[aria-pressed=true] { color: #9ff5e8 }
.aperture .spacer { flex: 1 }
.aperture .primary { height: 40px; padding: 0 18px; border-radius: 12px; background: var(--teal); color: #02201c; font-size: 15px; font-weight: 590; display: inline-flex; align-items: center; gap: 8px; letter-spacing: -.02em }
.aperture .primary:hover:enabled { background: #82f0df }
.aperture .primary:active:enabled { transform: scale(.97) }
.aperture .primary:disabled { background: #ffffff0a; color: var(--faint); cursor: default }
.aperture .primary.done { background: #11302c; color: #9ff5e8 }

.aperture .result { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 26px 14px 14px 26px; animation: ap-in .5s .18s var(--ease) both }
.aperture .url { font: 450 16px/24px "Geist Mono Variable", ui-monospace, monospace; letter-spacing: -.02em; color: var(--ink); white-space: nowrap }
.aperture .url span { color: var(--teal) }
.aperture .meta { display: flex; align-items: center; gap: 6px; font-size: 14px; color: var(--muted) }
.aperture .meta span:first-child { flex: 1 }
.aperture .meta .primary { min-width: 112px; justify-content: center }

.aperture .caveat { position: absolute; top: 718px; left: 0; right: 0; text-align: center; font-size: 14px; color: var(--faint); transition: top .62s var(--ease) }
.aperture .sent ~ .caveat { top: 658px }

@keyframes ap-in { from { opacity: 0; transform: translateY(4px) } }
@media (prefers-reduced-motion: reduce) {
  .aperture *, .aperture *:before { transition: none !important; animation: none !important }
}
`

const vertex = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`

const fragment = `
precision highp float;
uniform vec2 uSize;
uniform float uDpr;
uniform vec4 uBox;
uniform vec2 uLight;
uniform float uPulse;
uniform float uWave;
uniform float uSeal;

float box(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float lines(vec2 p) {
  vec2 g = abs(fract(p / 24.0 + 0.5) - 0.5) * 24.0;
  float minor = 1.0 - smoothstep(0.0, 0.9, min(g.x, g.y));
  vec2 c = abs(fract(p / 96.0 + 0.5) - 0.5) * 96.0;
  float major = 1.0 - smoothstep(0.0, 1.1, min(c.x, c.y));
  return minor * 0.45 + major * 0.55;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 lp = p - uBox.xy;
  float r = 22.0;
  float d = box(lp, uBox.zw, r);
  vec2 e = vec2(1.0, 0.0);
  vec2 n = normalize(vec2(
    box(lp + e.xy, uBox.zw, r) - box(lp - e.xy, uBox.zw, r),
    box(lp + e.yx, uBox.zw, r) - box(lp - e.yx, uBox.zw, r)) + 1e-5);

  float bevel = 60.0 - 22.0 * uSeal;
  float t = clamp(d / bevel, 0.0, 1.0);
  float edge = (1.0 - t) * (1.0 - t) * (1.0 - t);
  float lens = exp(-max(d, 0.0) / 280.0);
  vec2 shift = -n * (edge * (30.0 + 10.0 * uSeal) + lens * 16.0);

  vec3 grid = vec3(
    lines(p + shift * 0.9) * 0.40,
    lines(p + shift) * 0.80,
    lines(p + shift * 1.1) * 0.74);

  vec2 uv = p / uSize - 0.5;
  float vig = smoothstep(0.78, 0.12, length(uv * vec2(1.15, 1.0)));
  float outside = step(0.0, d);
  float facing = dot(n, uLight) * 0.5 + 0.5;

  vec3 col = vec3(0.010, 0.020, 0.022);
  col += vec3(0.012, 0.060, 0.055) * lens * (0.7 + 0.5 * uSeal) * vig;
  col += grid * (0.07 + 0.34 * edge + 0.08 * lens) * vig * outside;
  col = mix(col, vec3(0.018, 0.034, 0.034) + lines(p) * 0.025 * vec3(0.4, 0.8, 0.75), 1.0 - outside);

  float sheen = smoothstep(0.0, 5.0, d) * (1.0 - smoothstep(5.0, bevel, d));
  col += vec3(0.10, 0.42, 0.37) * sheen * pow(facing, 4.0) * 0.30;
  col += vec3(0.30, 0.80, 0.72) * exp(-abs(d - bevel) / 0.7) * 0.05 * (0.3 + facing);

  float rim = exp(-abs(d - 0.5) / 0.8);
  col += vec3(0.62, 0.98, 0.91) * rim * (0.18 + 0.82 * pow(facing, 1.5)) * (0.55 + 0.45 * uSeal + 0.4 * uPulse);
  col += vec3(0.25, 0.92, 0.82) * exp(-abs(d - uWave) / 9.0) * uPulse * 0.20 * outside * vig;

  col += (hash(p) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`

type Shape = { x: number; y: number; w: number; h: number }
type Lens = {
  draw: (shape: Shape, light: [number, number], pulse: number, wave: number, seal: number) => void
}

function makeLens(canvas: HTMLCanvasElement, width: number, height: number): Lens | undefined {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * dpr)
  canvas.height = Math.round(height * dpr)
  const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false })
  if (!gl) return undefined
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)
    if (!shader) return undefined
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
  }
  const program = gl.createProgram()
  const vs = compile(gl.VERTEX_SHADER, vertex)
  const fs = compile(gl.FRAGMENT_SHADER, fragment)
  if (!program || !vs || !fs) return undefined
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const a = gl.getAttribLocation(program, "a")
  gl.enableVertexAttribArray(a)
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
  const at = (name: string) => gl.getUniformLocation(program, name)
  const u = { size: at("uSize"), dpr: at("uDpr"), box: at("uBox"), light: at("uLight"), pulse: at("uPulse"), wave: at("uWave"), seal: at("uSeal") }
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.uniform2f(u.size, width, height)
  gl.uniform1f(u.dpr, dpr)
  return {
    draw(shape, light, pulse, wave, seal) {
      gl.uniform4f(u.box, shape.x + shape.w / 2, shape.y + shape.h / 2, shape.w / 2, shape.h / 2)
      gl.uniform2f(u.light, light[0], light[1])
      gl.uniform1f(u.pulse, pulse)
      gl.uniform1f(u.wave, wave)
      gl.uniform1f(u.seal, seal)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
  }
}

function Mark() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" rx="7" fill="#5fe8d4" />
      <rect x="6" y="9" width="12" height="6" rx="3" fill="#030606" />
    </svg>
  )
}

function Plus() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M8 3v10M3 8h10" />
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

export default function Aperture() {
  const [secret, setSecret] = useState(knob("secret", ""))
  const [stage, setStage] = useState(knob("stage", "compose", { options: ["compose", "sent"] }))
  const [files, setFiles] = useState<{ name: string; size: string }[]>([])
  const [expiry, setExpiry] = useState(1)
  const [copied, setCopied] = useState(false)
  const [drop, setDrop] = useState(false)

  const canvas = useRef<HTMLCanvasElement>(null)
  const composer = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const motion = useRef({ pulse: 0, seal: stage === "sent" ? 1 : 0, sealTo: stage === "sent" ? 1 : 0, light: [-0.6, -0.8] as [number, number], lightTo: [-0.6, -0.8] as [number, number], until: 0, raf: 0, last: 0 })
  const lens = useRef<Lens | undefined>(undefined)

  const ready = secret.trim().length > 0 || files.length > 0
  const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

  function shape(): Shape {
    const el = composer.current
    return el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : { x: 0, y: 0, w: 0, h: 0 }
  }

  function paint() {
    const m = motion.current
    const pulse = Math.max(0, (m.pulse - 0.12) / 0.88)
    lens.current?.draw(shape(), m.light, pulse, (1 - pulse) * 180, m.seal)
  }

  function kick(ms: number) {
    const m = motion.current
    m.until = Math.max(m.until, performance.now() + ms)
    if (still) {
      m.pulse = 0
      m.seal = m.sealTo
      m.light = m.lightTo
      requestAnimationFrame(paint)
      return
    }
    if (m.raf) return
    m.last = performance.now()
    const step = (now: number) => {
      const dt = Math.min(now - m.last, 48)
      m.last = now
      m.pulse *= Math.exp(-dt / 340)
      const ease = 1 - Math.exp(-dt / 160)
      m.seal += (m.sealTo - m.seal) * ease
      m.light = [m.light[0] + (m.lightTo[0] - m.light[0]) * ease, m.light[1] + (m.lightTo[1] - m.light[1]) * ease]
      const settling = m.pulse > 0.12 || Math.abs(m.sealTo - m.seal) > 0.01 || Math.abs(m.lightTo[0] - m.light[0]) + Math.abs(m.lightTo[1] - m.light[1]) > 0.02
      if (!settling) {
        m.pulse = 0
        m.seal = m.sealTo
        m.light = m.lightTo
      }
      paint()
      if (now < m.until || settling) m.raf = requestAnimationFrame(step)
      else m.raf = 0
    }
    m.raf = requestAnimationFrame(step)
  }

  useEffect(() => {
    if (!canvas.current) return
    lens.current = makeLens(canvas.current, size.w, size.h)
    paint()
    const m = motion.current
    return () => cancelAnimationFrame(m.raf)
  }, [])

  useEffect(() => {
    motion.current.sealTo = stage === "compose" ? 0 : 1
    kick(720)
  }, [stage])

  function type(text: string) {
    setSecret(text)
    motion.current.pulse = Math.max(motion.current.pulse, 0.85)
    kick(0)
  }

  function point(x: number, y: number, el: HTMLElement) {
    const rect = el.getBoundingClientRect()
    const scale = rect.width / size.w
    const s = shape()
    const dx = (x - rect.left) / scale - (s.x + s.w / 2)
    const dy = (y - rect.top) / scale - (s.y + s.h / 2)
    const length = Math.hypot(dx, dy) || 1
    motion.current.lightTo = [dx / length, dy / length]
    kick(0)
  }

  function attach() {
    const next = samples.find(sample => !files.some(file => file.name === sample.name))
    if (next) setFiles([...files, next])
  }

  function dropped(event: DragEvent) {
    event.preventDefault()
    setDrop(false)
    const list = Array.from(event.dataTransfer.files).map(file => ({ name: file.name, size: `${Math.max(1, Math.round(file.size / 1024))} KB` }))
    if (list.length) setFiles([...files, ...list])
  }

  function create() {
    if (!ready) return
    setStage("locking")
    window.setTimeout(() => setStage("sent"), still ? 0 : 640)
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
    setStage("compose")
    window.setTimeout(() => field.current?.focus(), 80)
  }

  const sent = stage === "sent"

  return (
    <main className="aperture" onPointerMove={event => point(event.clientX, event.clientY, event.currentTarget)}>
      <style>{surface}</style>
      <canvas ref={canvas} className="lens" data-name="lens" aria-hidden="true" />

      <header className="nav" data-name="nav">
        <a className="brand" href="#top"><Mark />SecureSend</a>
        <nav className="links">
          <a href="#integrations">Integrations</a>
          <a href="#security">Security</a>
          <a href="#self-host">Self-host</a>
        </nav>
      </header>

      <section className="hero" data-name="hero">
        <h1>Send a secret<br />that opens once.</h1>
        <p className="lede">Paste it or add a file. It is locked in this browser before anything leaves, and the link works one time.</p>
      </section>

      <div
        ref={composer}
        data-name="composer"
        className={`composer ${sent ? "sent" : ""} ${stage === "locking" ? "locking" : ""} ${drop ? "drop" : ""}`}
        onDragOver={event => { event.preventDefault(); setDrop(true) }}
        onDragLeave={() => setDrop(false)}
        onDrop={dropped}
      >
        {sent ? (
          <div className="result" data-name="result">
            <div className="url">{link.base}<span>{link.key}</span></div>
            <div className="meta">
              <span>Opens once. Expires in {choices[expiry]}.</span>
              <button data-name="again" className="ghost" onClick={reset}>Send another</button>
              <button data-name="copy" className={`primary ${copied ? "done" : ""}`} onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
            </div>
          </div>
        ) : (
          <>
            <div className="write">
              <textarea
                ref={field}
                data-name="secret"
                aria-label="Paste a secret"
                placeholder="Paste a secret"
                spellCheck={false}
                autoComplete="off"
                value={secret}
                readOnly={stage === "locking"}
                onChange={event => type(event.target.value)}
              />
              {files.length > 0 && (
                <div className="files">
                  {files.map(file => (
                    <span className="file" key={file.name}>
                      {file.name} <small>{file.size}</small>
                      <button aria-label={`Remove ${file.name}`} onClick={() => setFiles(files.filter(other => other !== file))}>
                        <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m2 2 6 6M8 2 2 8" /></svg>
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="bar">
              <button data-name="attach" className="ghost" onClick={attach}><Plus />Add files</button>
              <div className="expiry" role="group" aria-label="Expires in" data-name="expiry">
                <span className={["thumb", "thumb translate-x-full", "thumb translate-x-[200%]"][expiry]} />
                {choices.map((choice, index) => (
                  <button key={choice} aria-pressed={expiry === index} onClick={() => setExpiry(index)}>{choice}</button>
                ))}
              </div>
              <span className="spacer" />
              <button data-name="create" className="primary" disabled={!ready || stage === "locking"} onClick={create}>
                {stage === "locking" ? "Locking" : "Create link"}
              </button>
            </div>
          </>
        )}
      </div>

      <p className="caveat" data-name="caveat">Anyone with the full link can open it. Free, no account.</p>
    </main>
  )
}
