import { useState, useRef, type ReactNode } from "react"

export const size = { w: 1440, h: 900 }

const surface = `
.tide {
  --base: #090f12;
  --well: #060a0c;
  --face: #1c272c;
  --edge: #36454a;
  --quiet: #96a9b0;
  --ink: #edf6f6;
  --tide: #64edda;
  --fault: #ff998d;
  --mono: "Geist Mono", ui-monospace, monospace;
  --ease: cubic-bezier(.16,.76,.25,1);
  --rim: inset 0 1px 0 #f1ffff21, inset 0 0 0 1px #bdefff0a, 0 2px 3px #010507aa;
  --groove: inset 0 2px 4px #010405cc, 0 1px 0 #ebffff0e;
  font: 450 16px/1.5 "Geist", system-ui, sans-serif;
  letter-spacing: -.012em;
  color: var(--ink);
  height: 900px;
  background: var(--base);
  display: grid;
  grid-template-columns: 582px 1fr;
  color-scheme: dark;
}
.tide * { box-sizing: border-box }
.tide svg { flex: none }
.tide button, .tide input { font: inherit; letter-spacing: inherit; color: inherit; background: none; border: 0; outline: 0; padding: 0; min-width: 0 }
.tide button { cursor: pointer; position: relative; transition: background .2s, color .2s, filter .22s, box-shadow .22s, transform .2s var(--ease), opacity .2s }
.tide button:focus-visible { outline: 2px solid var(--tide); outline-offset: 4px }
.tide button:disabled { cursor: not-allowed }
.tide .identity {
  background: #0e161a;
  border-right: 1px solid #1b262a;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 83px 76px 83px 80px;
}
.tide .brand { display: flex; align-items: center; gap: 16px; font-size: 46px; font-weight: 590; letter-spacing: -.059em; line-height: 60px }
.tide .type { display: grid; gap: 45px }
.tide .display { font: 510 68px/72px "Geist", system-ui, sans-serif; letter-spacing: -.061em }
.tide .body { font-size: 20px; font-weight: 420; letter-spacing: -.022em; line-height: 28px }
.tide .sample { color: var(--tide); font: 450 20px/28px var(--mono); letter-spacing: -.025em }
.tide .spec { margin-top: 11px; font-size: 14px; color: var(--quiet); font-weight: 415; display: flex; gap: 11px; align-items: center; line-height: 20px }
.tide .spec b { font-weight: 515; color: #c3d1d6 }
.tide .spec b:after { content: "/"; margin-left: 11px; color: #516267 }
.tide .colors { display: flex; gap: 5px }
.tide .color { color: var(--quiet); flex: 1; text-align: center; font-size: 13px }
.tide .color i { display: block; height: 68px; border-radius: 6px; box-shadow: inset 0 0 0 1px #ebffff14; margin-bottom: 12px }
.tide .color:first-child i { border-radius: 15px 6px 6px 15px }
.tide .color:last-child i { border-radius: 6px 15px 15px 6px }
.tide .controls { display: flex; flex-direction: column; justify-content: space-between; padding: 86px 92px }
.tide .line { height: 1px; background: #223035 }
.tide .row { display: flex; justify-content: space-between; align-items: center; gap: 16px }
.tide .actions { display: grid; grid-template-columns: 1.1fr 1fr 1fr; gap: 18px }
.tide .key, .tide .thumb {
  background: linear-gradient(180deg, #263338, var(--face));
  color: var(--ink);
  box-shadow: var(--rim);
  border-radius: 15px;
}
.tide .key { height: 56px; padding: 0 18px; font-size: 17px; font-weight: 570; letter-spacing: -.02em; display: grid; place-items: center }
.tide .content { display: inline-flex; gap: 11px; align-items: center; justify-content: center }
.tide .primary {
  color: #032e2a;
  background: linear-gradient(#85f7e6, var(--tide) 45%, #43d5c1);
  box-shadow: inset 0 1.5px 0 #c6fff7, inset 0 -2px 1px #1aaf9f, 0 2px 4px #0006, 0 3px 20px #28e6cc16;
  font-weight: 630;
}
.tide .key:disabled { color: #65757a; background: #141d21; box-shadow: inset 0 1px 0 #f1ffff0c }
.tide .key:enabled:hover { filter: brightness(1.12); transform: translateY(-1px) }
.tide .key:enabled:active, .tide .key.done { color: var(--tide); background: #10322f; box-shadow: inset 0 2px 4px #0007, 0 1px 0 #f1ffff1a, inset 0 -1px 0 #32dec7ad; transform: translateY(1px); filter: none }
.tide .label { font-size: 16px; color: #d3dfe1; font-weight: 495; display: flex; align-items: center; gap: 9px; margin-bottom: 13px }
.tide .label svg { color: var(--quiet) }
.tide .field {
  display: flex; gap: 14px; align-items: center; background: var(--well); border-radius: 15px; padding: 0 10px 0 20px; height: 62px;
  border: 1px solid #2a373b;
  box-shadow: var(--groove);
  color: var(--ink);
  transition: background .25s, border-color .25s, box-shadow .25s;
}
.tide .field input { flex: 1; font: 450 17px/28px var(--mono); letter-spacing: -.02em; caret-color: var(--tide) }
.tide .field input::placeholder { color: #708289 }
.tide .field:hover { border-color: #44575e }
.tide .field:focus-within, .tide .field.lit {
  border-color: #69e9d8;
  background-color: #081817;
  box-shadow: var(--groove), inset 0 -1px 0 #59ffe36b, inset 0 -10px 20px -10px #43dbc51c, 0 0 0 4px #3de7d115, 0 3px 24px #31e3cd0a;
}
.tide .field.invalid { background: #160f10; border-color: #b05951 }
.tide .invalid:focus-within { border-color: var(--fault); box-shadow: var(--groove), 0 0 0 4px #ff998d18 }
.tide .field button { display: grid; place-items: center; color: var(--quiet); height: 40px; width: 40px; border-radius: 10px }
.tide .field button:enabled:hover { color: var(--ink); background: #a4d3d912 }
.tide .field button:enabled:active { transform: scale(.92) }
.tide .hint { margin-top: 10px; height: 22px; display: flex; color: var(--quiet); font-size: 14px; gap: 7px; align-items: center; transition: color .22s }
.tide .error { color: var(--fault) }
.tide .password { transition: opacity .25s }
.tide .off { opacity: .46 }
.tide .options { align-items: flex-end }
.tide .segments {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; width: 380px; height: 54px;
  padding: 5px; background: var(--well); border: 1px solid #233035; box-shadow: var(--groove);
  border-radius: 16px; position: relative; isolation: isolate;
}
.tide .thumb { position: absolute; z-index: -1; top: 5px; left: 5px; bottom: 5px; width: calc((100% - 10px) / 3); transition: translate .36s var(--ease); border-radius: 11px; background: linear-gradient(#264440, #152f2e); box-shadow: inset 0 1px 0 #adfff324, inset 0 -1px 0 #60efd888, 0 1px 3px #0008 }
.tide .segments button { font-size: 16px; font-weight: 510; color: var(--quiet); border-radius: 11px }
.tide .segments button:hover { color: var(--ink) }
.tide .segments button[aria-pressed=true] { color: #83f8e6 }
.tide .segments button:active { transform: scale(.95) }
.tide .toggle { display: inline-flex; align-items: center; gap: 12px; height: 54px; font-weight: 485; color: var(--quiet); border-radius: 10px }
.tide .toggle[aria-checked=true] { color: var(--ink) }
.tide .track { width: 56px; height: 32px; border-radius: 30px; background-color: #192328; box-shadow: var(--groove), inset 0 0 0 1px #354246; padding: 4px; transition: background-color .24s, box-shadow .24s }
.tide .track:before { content: ""; display: block; border-radius: 50%; width: 24px; height: 24px; background: linear-gradient(180deg, #fff, #dce6e6); box-shadow: 0 2px 4px #0006, inset 0 -1px 0 #0002; transition: transform .32s var(--ease), scale .2s var(--ease) }
.tide [aria-checked=true] .track { background-color: #30c6b1; box-shadow: inset 0 2px 4px #03433d66, 0 1px 0 #9cfff2aa, 0 2px 13px #3eeee419 }
.tide [aria-checked=true] .track:before { transform: translateX(24px) }
.tide .toggle:hover .track { filter: brightness(1.12) }
.tide .toggle:active .track:before { scale: .93 }
.tide .statuses, .tide .icons { display: flex; gap: 12px; align-items: center }
.tide .status { display: inline-flex; gap: 7px; align-items: center; font-size: 14px; font-weight: 500; border-radius: 30px; padding: 6px 13px; box-shadow: inset 0 0 0 1px #d1ffff0d; background: #172126; color: #bdcbd0 }
.tide .status.live { background: #102925; color: var(--tide) }
.tide .live:before { content: ""; height: 7px; width: 7px; border-radius: 50%; background: var(--tide); box-shadow: 0 0 7px #64edda75; margin: 0 3px 0 1px }
.tide .status.expired { color: var(--quiet); background: #10191d }
.tide .icon { width: 46px; height: 46px; padding: 0; border-radius: 13px; color: #d1dfe2 }
.tide .change { animation: tide-change .3s var(--ease) both }
@keyframes tide-change { from { opacity: 0; transform: translateY(3px) scale(.98) } }
@media (prefers-reduced-motion: reduce) {
  .tide *, .tide *:before { transition: none !important; animation: none !important }
}
`

const glyphs = {
  link: <path d="M10 13.8a4.7 4.7 0 0 0 6.7 0l3.2-3.2a4.7 4.7 0 0 0-6.6-6.7l-1.6 1.6M14 10.2a4.7 4.7 0 0 0-6.7 0l-3.2 3.2a4.7 4.7 0 0 0 6.6 6.7l1.6-1.6" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="3" /><path d="M15.5 5V4.8A2.8 2.8 0 0 0 12.7 2H5a3 3 0 0 0-3 3v7.7a2.8 2.8 0 0 0 2.8 2.8H5" /></>,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6.8V12l3.5 2" /></>,
  eye: <><path d="M2 12s3.2-7 10-7 10 7 10 7-3.2 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  hidden: <path d="M3 3l18 18M9.8 5.2C10.5 5 11 5 12 5c6.8 0 10 7 10 7s-.8 1.8-2.6 3.6M15.7 18.3A10 10 0 0 1 12 19C5.2 19 2 12 2 12s1.3-3 4.5-5.3M9 10a3.7 3.7 0 0 0 5 5" />,
  warning: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5.5m0 4v.1" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="3" /><path d="M7.5 10V7a4.5 4.5 0 0 1 9 0v3M12 14.5v2" /></>,
  reset: <path d="M4.2 9a8.3 8.3 0 1 1 .3 7M4 4v5.5h5.5" />,
  trash: <path d="M3.5 6h17M9 5V3h6v2M5.5 6l.9 13c.1 1 1 2 2 2h7.2c1 0 1.9-1 2-2l.9-13M10 10v7m4-7v7" />,
}

type Glyph = keyof typeof glyphs

function Icon({ name, px = 20 }: { name: Glyph; px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[name]}
    </svg>
  )
}

function Signature() {
  return (
    <div className="brand">
      <svg width="61" height="60" viewBox="0 0 61 60" fill="none" aria-hidden="true">
        <path fill="#209e94" d="M6 17 20 7l27 17a13 13 0 0 1 3 19L41 53 13 35C6 31 3 23 6 17Z" />
        <path fill="#75f4e3" d="M3 31C.5 22 4 14 12 9L22 3c5-3 11-3 16 0l16 10c-9-3-15-2-22 2L15 25c-6 4-9 7-9 12Z" />
        <path fill="#51e1cf" d="M58 29c2.5 9-1 17-9 22l-10 6c-5 3-11 3-16 0L7 47c9 3 15 2 22-2l17-10c6-4 9-7 9-12Z" />
      </svg>
      SecureSend
    </div>
  )
}

function Spec({ role, children }: { role: string; children: ReactNode }) {
  return <div className="spec"><b>{role}</b>{children}</div>
}

function Identity() {
  return (
    <section data-name="identity" className="identity">
      <Signature />
      <div className="type">
        <div><div className="display">Open once.</div><Spec role="Display">Geist Medium · 68/72</Spec></div>
        <div><div className="body">Anyone with the full link can open it.</div><Spec role="Body">Geist Regular · 20/28</Spec></div>
        <div><div className="sample">7kF2-wQ9x-rP46</div><Spec role="Secret">Geist Mono · 20/28</Spec></div>
      </div>
      <div className="colors">
        <div className="color"><i className="bg-[var(--base)]" />Base</div>
        <div className="color"><i className="bg-[var(--face)]" />Face</div>
        <div className="color"><i className="bg-[var(--edge)]" />Edge</div>
        <div className="color"><i className="bg-[var(--quiet)]" />Muted</div>
        <div className="color"><i className="bg-[var(--ink)]" />Ink</div>
        <div className="color"><i className="bg-[var(--tide)]" />Tide</div>
        <div className="color"><i className="bg-[var(--fault)]" />Error</div>
      </div>
    </section>
  )
}

function Action({ name, icon, variant, label, success, onPress }: {
  name: string; icon: Glyph; variant?: "primary" | "icon"; label: string; success: string; onPress?: () => Promise<void> | void
}) {
  const [result, setResult] = useState<string>()
  const timer = useRef<number | undefined>(undefined)
  async function press() {
    window.clearTimeout(timer.current)
    try {
      await onPress?.()
      setResult(success)
    } catch {
      setResult("Copy failed")
    }
    timer.current = window.setTimeout(() => setResult(""), 1900)
  }
  return (
    <button data-name={name} type="button" className={`key ${variant ?? ""} ${result ? "done" : ""}`} onClick={press} aria-label={result || label} title={variant === "icon" ? result || label : undefined}>
      <span className={result === undefined ? "content" : "content change"} key={result}>
        <Icon name={result === "Copy failed" ? "warning" : result ? "check" : icon} />
        {variant !== "icon" && (result || label)}
      </span>
    </button>
  )
}

function Expiry() {
  const [hours, setHours] = useState(24)
  return (
    <div>
      <div className="label"><Icon name="clock" px={18} />Expires in</div>
      <div className="segments" role="group" aria-label="Expires in">
        <div className={hours === 1 ? "thumb" : hours === 24 ? "thumb translate-x-full" : "thumb translate-x-[200%]"} />
        <button data-name="short" aria-pressed={hours === 1} onClick={() => setHours(1)}>1 hour</button>
        <button data-name="day" aria-pressed={hours === 24} onClick={() => setHours(24)}>24 hours</button>
        <button data-name="long" aria-pressed={hours === 72} onClick={() => setHours(72)}>72 hours</button>
      </div>
    </div>
  )
}

function Field({ name, label, value, onChange, disabled, invalid, lit, masked }: {
  name: string; label: string; value: string; onChange: (text: string) => void; disabled?: boolean; invalid?: boolean; lit?: boolean; masked: boolean
}) {
  const [mask, setMask] = useState<boolean>()
  const hidden = mask ?? masked
  return (
    <div className={`field ${lit ? "lit" : ""} ${invalid ? "invalid" : ""}`}>
      <input data-name={name} aria-label={label} value={value} type={hidden ? "password" : "text"} placeholder={label} autoComplete="off" spellCheck={false} onChange={event => onChange(event.target.value)} aria-invalid={invalid} disabled={disabled} />
      <button data-name={`show-${name}`} aria-label={hidden ? "Show " + name : "Hide " + name} disabled={disabled} onClick={() => setMask(!hidden)}>
        <span className={mask === undefined ? "" : "change"} key={String(hidden)}><Icon name={hidden ? "eye" : "hidden"} /></span>
      </button>
    </div>
  )
}

const sample = "7kF2-wQ9x-rP46"
const link = "https://securesend.example/s/af37q#example"

export default function Tide() {
  const [secret, setSecret] = useState(sample)
  const [password, setPassword] = useState("ocean")
  const [required, setRequired] = useState(true)
  const [lit, setLit] = useState(true)
  const invalid = required && password.length < 8
  return (
    <main className="tide" data-ok="Compare locally installed Geist faces in this single-file study before bundling the chosen type." onPointerDown={() => setLit(false)} onFocus={() => setLit(false)}>
      <style data-name="material">{surface}</style>
      <Identity />
      <section data-name="controls" className="controls">
        <div className="actions" data-name="actions">
          <Action name="create" variant="primary" icon="link" label="Create link" success="Created" />
          <Action name="copy" icon="copy" label="Copy link" success="Copied" onPress={() => navigator.clipboard.writeText(link)} />
          <button disabled className="key"><span className="content"><Icon name="link" />Create link</span></button>
        </div>
        <div className="line" />
        <div data-name="entry">
          <div className="label">Paste a secret</div>
          <Field name="secret" label="Paste a secret" value={secret} onChange={setSecret} lit={lit} masked={false} />
        </div>
        <div className="row options" data-name="options">
          <Expiry />
          <button data-name="switch" className="toggle" role="switch" aria-label="Require password" aria-checked={required} onClick={() => setRequired(!required)}>
            <span className="track" />Require password
          </button>
        </div>
        <div className={required ? "password" : "password off"} data-name="protection">
          <div className="label"><Icon name="lock" px={18} />Password</div>
          <Field name="password" label="Password" value={password} onChange={setPassword} invalid={invalid} disabled={!required} masked />
          <div className={invalid ? "hint error" : "hint"} role="status">
            {invalid && <Icon name="warning" px={16} />}
            {!required ? "No password required." : invalid ? "Use at least 8 characters." : "Share the password separately."}
          </div>
        </div>
        <div className="line" />
        <div className="row" data-name="states">
          <div className="statuses">
            <span className="status live">Live</span>
            <span className="status"><Icon name="check" px={16} />Opened</span>
            <span className="status expired"><Icon name="clock" px={15} />Expired</span>
          </div>
          <div className="icons">
            <Action variant="icon" name="reset" icon="reset" label="Restore sample" success="Restored" onPress={() => setSecret(sample)} />
            <Action variant="icon" name="clone" icon="copy" label="Copy link" success="Copied" onPress={() => navigator.clipboard.writeText(link)} />
            <Action variant="icon" name="clear" icon="trash" label="Clear secret" success="Cleared" onPress={() => setSecret("")} />
          </div>
        </div>
      </section>
    </main>
  )
}
