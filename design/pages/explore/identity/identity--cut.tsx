import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { knob } from 'spool'
import { type ReactNode, useEffect, useRef, useState } from 'react'

export const size = { w: 1440, h: 900 }

export const states = {
  empty: { secret: '' },
  password: { password: true },
  opened: { status: 'opened' },
  expired: { status: 'expired' },
}

/*
 * Cut. Every surface that carries a secret has its top right corner cut at 45
 * degrees. The cut-away piece is the one-time part: it sits in the corner, in
 * teal, while a thing is live or is the one in play (focus, the chosen expiry,
 * a live link). When a link opens, the piece leaves. Nothing else is teal.
 */
const SHEET_CSS = `
.cs {
  --ground: #08090a;
  --surface: #0e1011;
  --raised: #15181a;
  --line: #22282b;
  --line-2: #323a3e;
  --ink: #eef2f1;
  --muted: #8f9998;
  --faint: #59625f;
  --teal: #2fd3bd;
  --teal-hi: #72e8d6;
  --teal-wash: #0b2522;
  --teal-ink: #021613;
  --coral: #f2806c;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  font-family: "Geist Variable", Inter, ui-sans-serif, system-ui, sans-serif;
  font-feature-settings: "ss01", "cv11";
  -webkit-font-smoothing: antialiased;
}
.cs .mono {
  font-family: "Geist Mono Variable", "JetBrains Mono", "DM Mono", ui-monospace, Menlo, monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}
.cs .grp { position: relative; --c: 8px; --g: 2px; }
.cs .edge {
  clip-path: polygon(0 0, calc(100% - var(--c)) 0, 100% var(--c), 100% 100%, 0 100%);
}
.cs .edge-in {
  clip-path: polygon(0 0, calc(100% - var(--c) + 0.42px) 0, 100% calc(var(--c) - 0.42px), 100% 100%, 0 100%);
}
.cs .piece {
  position: absolute;
  top: calc(-1 * var(--g));
  right: calc(-1 * var(--g));
  width: var(--c);
  height: var(--c);
  background: var(--teal);
  clip-path: polygon(0 0, 100% 0, 100% 100%);
  opacity: 0;
  transform: translate(-4px, 4px);
  transition: opacity 160ms var(--ease), transform 240ms var(--ease);
  pointer-events: none;
}
.cs .piece[data-on="true"],
.cs .grp:has(:focus-visible) > .piece { opacity: 1; transform: none; }
.cs .piece[data-gone="true"] { opacity: 0; transform: translate(10px, -10px); transition-duration: 200ms, 420ms; }
.cs .fade { transition: background-color 140ms var(--ease), color 140ms var(--ease), opacity 200ms var(--ease), transform 240ms var(--ease); }
.cs .swap { animation: cs-swap 220ms var(--ease); }
@keyframes cs-swap { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.cs .open-rows { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 260ms var(--ease), opacity 200ms var(--ease); opacity: 0; }
.cs .open-rows[data-open="true"] { grid-template-rows: 1fr; opacity: 1; }
.cs textarea::placeholder, .cs input::placeholder { color: var(--faint); }
.cs textarea, .cs input { caret-color: var(--teal); }
@media (prefers-reduced-motion: reduce) {
  .cs *, .cs *::before { transition-duration: 0ms !important; animation: none !important; }
}
`

/* ---------- the mark and the wordmark ---------- */

type Life = 'live' | 'opened' | 'expired'

function Mark({ size: s, life = 'live' }: { size: number; life?: Life }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" aria-label="SecureSend" className="block shrink-0">
      {life === 'expired' ? (
        <path d="M2.75 4.75H12.7L19.25 11.3V21.25H2.75Z" fill="none" className="stroke-(--faint)" strokeWidth={1.5} />
      ) : (
        <path d="M2 4H13L20 11V22H2Z" className="fill-(--ink)" />
      )}
      {life === 'live' ? <path d="M14.5 2H22V9.5Z" className="fill-(--teal)" /> : null}
    </svg>
  )
}

/* SecureSend, drawn on a 14 unit grid: one pen, every corner cut at 45 degrees. */
const GLYPHS = {
  S: 'M0 13H6L8 11V9L6 7H3L1 5V3L3 1H9',
  e: 'M1 9H7V7L5 5H3L1 7V11L3 13H8',
  c: 'M8 5H3L1 7V11L3 13H8',
  u: 'M1 4V11L3 13H7M7 4V14',
  r: 'M1 4V14M1 7L3 5H6.5',
  n: 'M1 4V14M1 5H5L7 7V14',
  d: 'M7 0V14M7 13H3L1 11V7L3 5H7',
}
const WORD: { g: keyof typeof GLYPHS; x: number }[] = [
  { g: 'S', x: 0 },
  { g: 'e', x: 10.6 },
  { g: 'c', x: 20.2 },
  { g: 'u', x: 29.8 },
  { g: 'r', x: 39.4 },
  { g: 'e', x: 47.2 },
  { g: 'S', x: 57.2 },
  { g: 'e', x: 67.8 },
  { g: 'n', x: 77.4 },
  { g: 'd', x: 87 },
]

function Wordmark({ height, width }: { height: number; width: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 95 14" aria-label="SecureSend" className="block shrink-0 text-(--ink)">
      {WORD.map(({ g, x }) => (
        <path key={x} d={GLYPHS[g]} transform={`translate(${x} 0)`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="miter" strokeLinecap="butt" />
      ))}
    </svg>
  )
}

/* ---------- icons, 16 grid, 1.5 pen, the same cut ---------- */

const ICONS = {
  copy: 'M5.5 5.5V1.75H12.25L14.25 3.75V10.5H10.5M1.75 5.5H8.5L10.5 7.5V14.25H1.75Z',
  check: 'M2.75 8.5L6.25 12L13.25 4.25',
  eye: 'M1.5 8L5 4.5H11L14.5 8L11 11.5H5Z M8 6.25L9.75 8L8 9.75L6.25 8Z',
  hide: 'M1.5 8L5 4.5H11L14.5 8L11 11.5H5Z M2.5 13.5L13.5 2.5',
  revoke: 'M2 4.25H14M6 4.25V1.75H10V4.25M3.75 4.25L4.5 14.25H11.5L12.25 4.25M6.75 7V11.5M9.25 7V11.5',
  close: 'M3.5 3.5L12.5 12.5M12.5 3.5L3.5 12.5',
  link: 'M6.5 9.5L9.5 6.5M7 4L9 2H12L14 4V7L12 9M9 12L7 14H4L2 12V9L4 7',
}

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden className="block shrink-0">
      <path d={ICONS[name]} stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  )
}

/* ---------- primitives ---------- */

type Tone = 'primary' | 'secondary'

function Button({
  tone = 'secondary',
  disabled = false,
  focus = false,
  icon,
  children,
  onClick,
  name,
}: {
  name?: string
  tone?: Tone
  disabled?: boolean
  focus?: boolean
  icon?: keyof typeof ICONS
  children: ReactNode
  onClick?: () => void
}) {
  const look = disabled
    ? 'bg-(--raised) text-(--faint) cursor-not-allowed'
    : tone === 'primary'
      ? 'bg-(--teal) text-(--teal-ink) hover:bg-(--teal-hi) active:translate-y-px'
      : 'bg-(--line-2) text-(--ink) hover:bg-(--muted) active:translate-y-px'
  const inner = disabled || tone === 'primary' ? '' : 'bg-(--raised) group-hover/b:bg-(--line)'
  return (
    <span className="grp group/b inline-flex">
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        data-name={name}
        className={`edge fade flex h-10 items-center p-px outline-none ${look}`}
      >
        <span className={`edge-in fade flex h-full items-center gap-2 px-4 whitespace-nowrap text-[14px] font-[550] tracking-[-0.005em] ${inner}`}>
          {icon ? <Icon name={icon} /> : null}
          <span key={String(children)} className="swap">{children}</span>
        </span>
      </button>
      <span className="piece" data-on={focus} />
    </span>
  )
}

function IconButton({ icon, label, onClick, focus = false, disabled = false }: { icon: keyof typeof ICONS; label: string; onClick?: () => void; focus?: boolean; disabled?: boolean }) {
  return (
    <span className="grp inline-flex [--c:6px]">
      <button
        type="button"
        aria-label={label}
        title={label}
        disabled={disabled}
        onClick={onClick}
        className={`edge fade grid size-9 place-items-center outline-none ${disabled ? 'text-(--faint) cursor-not-allowed' : 'text-(--muted) hover:bg-(--raised) hover:text-(--ink) active:translate-y-px'}`}
      >
        <Icon name={icon} />
      </button>
      <span className="piece" data-on={focus} />
    </span>
  )
}

type FieldState = 'rest' | 'focus' | 'error' | 'disabled'

/* the box every editable thing sits in: a 1px edge that follows the cut */
function Well({ state, c = 10, children }: { state: FieldState; c?: number; children: ReactNode }) {
  const edge = { rest: 'bg-(--line-2)', focus: 'bg-(--teal)', error: 'bg-(--coral)', disabled: 'bg-(--line)' }[state]
  const fill = state === 'disabled' ? 'bg-(--ground)' : 'bg-(--surface)'
  return (
    <div className={`grp ${c === 10 ? '[--c:10px]' : '[--c:8px]'}`}>
      <div className={`edge fade p-px ${edge}`}>
        <div className={`edge-in fade ${fill}`}>{children}</div>
      </div>
      <span className="piece" data-on={state === 'focus'} />
    </div>
  )
}

function Line({ state, value, placeholder, note }: { state: FieldState; value: string; placeholder: string; note: string }) {
  const [v, setV] = useState(value)
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <Well state={state} c={8}>
        <input
          value={v}
          disabled={state === 'disabled'}
          onChange={(e) => setV(e.target.value)}
          placeholder={placeholder}
          aria-invalid={state === 'error'}
          className={`mono h-10 w-full bg-transparent px-3 text-[13px] outline-none ${state === 'disabled' ? 'text-(--faint)' : 'text-(--ink)'}`}
        />
      </Well>
      <span className={`text-[12px] leading-4 ${state === 'error' ? 'text-(--coral)' : 'text-(--faint)'}`}>{note}</span>
    </div>
  )
}

function Chip({ life, at }: { life: Life; at: string }) {
  const look = {
    live: 'bg-(--teal-wash) text-(--teal)',
    opened: 'bg-(--raised) text-(--muted)',
    expired: 'bg-(--surface) text-(--faint)',
  }[life]
  const word = { live: 'Live', opened: 'Opened', expired: 'Expired' }[life]
  return (
    <span key={life} className={`edge swap inline-flex h-6 items-center gap-1.5 pr-2.5 pl-2 text-[12px] font-[550] [--c:6px] ${look}`}>
      <Mark size={11} life={life} />
      {word}
      <span className="mono font-normal opacity-70">{at}</span>
    </span>
  )
}

function Switch({ on, onChange, label }: { on: boolean; onChange: (on: boolean) => void; label: string }) {
  return (
    <span className="grp inline-flex [--c:6px]">
      <button
        type="button"
        role="switch"
        data-name="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={`edge fade relative h-[22px] w-10 shrink-0 outline-none ${on ? 'bg-(--teal)' : 'bg-(--line-2)'}`}
      >
        <span className={`edge fade absolute top-[3px] left-[3px] size-4 [--c:5px] ${on ? 'translate-x-[18px] bg-(--ground)' : 'bg-(--muted)'}`} />
      </button>
      <span className="piece" />
    </span>
  )
}

const EXPIRY = ['1 hour', '24 hours', '72 hours'] as const
type Expiry = (typeof EXPIRY)[number]
const HOURS: Record<Expiry, number> = { '1 hour': 1, '24 hours': 24, '72 hours': 72 }
const SLUG: Record<Expiry, string> = { '1 hour': '1-hour', '24 hours': '24-hours', '72 hours': '72-hours' }
const SLIDE: Record<Expiry, string> = { '1 hour': 'translate-x-0', '24 hours': 'translate-x-[104px]', '72 hours': 'translate-x-[208px]' }

function ExpiryPicker({ value, onChange }: { value: Expiry; onChange: (v: Expiry) => void }) {
  return (
    <div className="edge w-fit bg-(--line-2) p-px [--c:10px]">
      <div role="radiogroup" aria-label="Expires after" className="edge-in relative flex bg-(--surface) p-[2px]">
        <span aria-hidden className={`fade absolute top-[2px] left-[2px] h-[34px] w-[104px] [--c:7px] [--g:2px] ${SLIDE[value]}`}>
          <span className="edge block size-full bg-(--line-2)" />
          <span className="piece" data-on />
        </span>
        {EXPIRY.map((e) => (
          <button
            key={e}
            type="button"
            role="radio"
            data-name={SLUG[e]}
            aria-checked={e === value}
            onClick={() => onChange(e)}
            className={`fade relative h-[34px] w-[104px] text-[13px] font-[550] outline-none focus-visible:underline focus-visible:decoration-(--teal) focus-visible:underline-offset-4 ${e === value ? 'text-(--ink)' : 'text-(--muted) hover:text-(--ink)'}`}
          >
            {e}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------- the sheet's own paper ---------- */

function Row({ name, children, says }: { name: string; children: ReactNode; says?: string }) {
  return (
    <section data-name={name.toLowerCase()} className="grid grid-cols-[112px_minmax(0,1fr)] gap-x-8 border-t border-(--line) pt-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-[13px] font-[600] text-(--ink)">{name}</h2>
        {says ? <p className="text-[12px] leading-[17px] text-(--faint)">{says}</p> : null}
      </div>
      <div>{children}</div>
    </section>
  )
}

function Caption({ children }: { children: ReactNode }) {
  return <span className="mono text-[11px] text-(--faint)">{children}</span>
}

const SWATCHES = [
  { name: 'ground', hex: '#08090a', cls: 'bg-(--ground)' },
  { name: 'surface', hex: '#0e1011', cls: 'bg-(--surface)' },
  { name: 'raised', hex: '#15181a', cls: 'bg-(--raised)' },
  { name: 'line', hex: '#323a3e', cls: 'bg-(--line-2)' },
  { name: 'ink', hex: '#eef2f1', cls: 'bg-(--ink)' },
  { name: 'muted', hex: '#8f9998', cls: 'bg-(--muted)' },
  { name: 'teal', hex: '#2fd3bd', cls: 'bg-(--teal)' },
  { name: 'coral', hex: '#f2806c', cls: 'bg-(--coral)' },
]

const LINK_BASE = 'securesend.dev/s/'
function newId() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
  let id = ''
  for (let i = 0; i < 8; i++) id += abc[Math.floor(Math.random() * abc.length)]
  return id
}
function clock(d: Date) {
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export default function IdentityCut() {
  const [secret, setSecret] = useState(knob('secret', 'DATABASE_URL=postgres://orders:k3v9-Rt2q-wM8x@db.internal:5432/orders'))
  const [focused, setFocused] = useState(false)
  const [missing, setMissing] = useState(false)
  const [expiry, setExpiry] = useState<Expiry>(knob('expiry', '24 hours', { options: [...EXPIRY] }) as Expiry)
  const [password, setPassword] = useState(knob('password', false))
  const [pass, setPass] = useState('harbor-quiet-7')
  const [showPass, setShowPass] = useState(false)
  const [life, setLife] = useState<Life>(knob('status', 'live', { options: ['live', 'opened', 'expired'] }) as Life)
  const [id, setId] = useState('Q7mK2xRp')
  const [key, setKey] = useState('4hT9vX0aLw2cNe')
  const [creating, setCreating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [madeAt, setMadeAt] = useState('14:02')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const until = new Date(Date.now() + HOURS[expiry] * 3600_000).toLocaleString('en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' })
  const bytes = new TextEncoder().encode(secret).length

  function create() {
    if (secret.trim() === '') {
      setMissing(true)
      return
    }
    setCreating(true)
    later(() => {
      setCreating(false)
      setId(newId())
      setKey(newId() + newId().slice(0, 6))
      setLife('live')
      setCopied(false)
      setMadeAt(clock(new Date()))
    }, 650)
  }
  function end(how: Life) {
    setLife(how)
    setCopied(false)
  }
  function copy() {
    navigator.clipboard?.writeText(`https://${LINK_BASE}${id}#${key}`).catch(() => undefined)
    setCopied(true)
    later(() => setCopied(false), 1800)
  }

  const fieldState: FieldState = missing ? 'error' : focused ? 'focus' : 'rest'

  return (
    <main className="cs flex h-full w-full bg-(--ground) text-(--ink)">
      <style>{SHEET_CSS}</style>

      <aside data-name="identity" className="flex w-[452px] shrink-0 flex-col gap-10 border-r border-(--line) px-14 pt-14">
        <div data-name="lockup" className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <Mark size={44} />
            <Wordmark height={26} width={176} />
          </div>
          <p className="max-w-[330px] text-[14px] leading-[21px] text-(--muted)">
            Every secret has one corner cut away. While its link is live, the piece sits in the corner. When the link opens, the piece is gone.
          </p>
        </div>

        <div data-name="marks" className="flex items-end gap-7">
          <div className="flex flex-col gap-2"><Mark size={64} /><Caption>64</Caption></div>
          <div className="flex flex-col gap-2"><Mark size={32} /><Caption>32</Caption></div>
          <div className="flex flex-col gap-2"><Mark size={16} /><Caption>16</Caption></div>
          <span className="mb-[22px] h-12 w-px bg-(--line)" />
          <div className="flex flex-col gap-2"><Mark size={32} life="opened" /><Caption>opened</Caption></div>
          <div className="flex flex-col gap-2"><Mark size={32} life="expired" /><Caption>expired</Caption></div>
        </div>

        <div data-name="type" className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[56px] leading-[0.95] font-[620] tracking-[-0.04em]">Open once.</span>
            <Caption>56 / 620</Caption>
          </div>
          <div className="flex items-baseline justify-between gap-6">
            <span className="text-[20px] leading-[26px] font-[560] tracking-[-0.015em]">Anyone with the full link can open it.</span>
            <Caption>20</Caption>
          </div>
          <div className="flex items-baseline justify-between gap-6">
            <span className="text-[15px] leading-[23px] text-(--muted)">Encrypted in this browser before it is sent. The key rides in the link, after the #, and never reaches the server.</span>
            <Caption>15</Caption>
          </div>
          <div className="flex items-baseline justify-between gap-6">
            <span className="mono text-[12px] text-(--ink)">Q7mK2xRp · 24 hours · 1 open</span>
            <Caption>mono 12</Caption>
          </div>
        </div>

        <div data-name="colour" className="grid grid-cols-4 gap-x-4 gap-y-4">
          {SWATCHES.map((s) => (
            <div key={s.name} className="flex flex-col gap-1.5">
              <span className="grp block [--c:8px]">
                <span className="edge block h-9 bg-(--line-2) p-px">
                  <span className={`edge-in block size-full ${s.cls}`} />
                </span>
              </span>
              <span className="text-[12px] leading-4 font-[550]">{s.name}</span>
              <Caption>{s.hex}</Caption>
            </div>
          ))}
        </div>
      </aside>

      <div data-name="primitives" className="flex min-w-0 flex-1 flex-col gap-10 px-16 pt-14">
        <Row name="Field" says="Focus brings the piece in.">
          <div className="flex flex-col gap-5">
            <Well state={fieldState}>
              <textarea
                value={secret}
                data-name="secret"
                aria-label="Secret"
                aria-invalid={missing}
                onChange={(e) => {
                  setSecret(e.target.value)
                  setMissing(false)
                }}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Paste a secret"
                spellCheck={false}
                className="mono block h-[92px] w-full resize-none bg-transparent px-4 pt-3.5 text-[14px] leading-[21px] text-(--ink) outline-none"
              />
              <div className="flex h-9 items-center justify-between border-t border-(--line) px-4">
                <span className={`text-[12px] ${missing ? 'text-(--coral)' : 'text-(--faint)'}`}>{missing ? 'Paste a secret first.' : 'Encrypted here, before it is sent.'}</span>
                <span className="mono text-[11px] text-(--faint)">{bytes} B</span>
              </div>
            </Well>
            <div className="flex gap-5">
              <Line state="rest" value="" placeholder="Paste a secret" note="Rest" />
              <Line state="focus" value="harbor-quiet-7" placeholder="" note="Focus" />
              <Line state="error" value="" placeholder="Paste a secret" note="Paste a secret first." />
              <Line state="disabled" value="Already opened" placeholder="" note="Disabled" />
            </div>
          </div>
        </Row>

        <Row name="Choices" says="The chosen one carries the piece.">
          <div className="flex items-start gap-12">
            <div className="flex flex-col gap-2.5">
              <ExpiryPicker value={expiry} onChange={setExpiry} />
              <span className="text-[12px] text-(--faint)">
                Expires <span className="mono text-(--muted)">{until}</span> if nobody opens it.
              </span>
            </div>
            <div className="flex w-[300px] flex-col gap-3">
              <label className="flex h-10 items-center gap-3 text-[14px] font-[550]">
                <Switch on={password} onChange={setPassword} label="Require a password" />
                Require a password
              </label>
              <div className="open-rows" data-open={password}>
                <div className="overflow-hidden">
                  <Well state="rest" c={8}>
                    <div className="flex h-10 items-center pr-1">
                      <input
                        value={pass}
                        type={showPass ? 'text' : 'password'}
                        aria-label="Password"
                        tabIndex={password ? 0 : -1}
                        onChange={(e) => setPass(e.target.value)}
                        className="mono h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] text-(--ink) outline-none"
                      />
                      <IconButton icon={showPass ? 'hide' : 'eye'} label={showPass ? 'Hide password' : 'Show password'} onClick={() => setShowPass(!showPass)} />
                    </div>
                  </Well>
                </div>
              </div>
            </div>
          </div>
        </Row>

        <Row name="Actions" says="Tab to see focus.">
          <div className="flex items-start gap-6">
            <div className="flex flex-col gap-2">
              <Button name="create" tone="primary" icon="link" onClick={create} disabled={creating}>{creating ? 'Creating link' : 'Create link'}</Button>
              <Caption>primary</Caption>
            </div>
            <div className="flex flex-col gap-2">
              <Button name="copy" icon={copied ? 'check' : 'copy'} focus={copied} onClick={copy} disabled={life !== 'live'}>{copied ? 'Copied' : 'Copy link'}</Button>
              <Caption>{copied ? 'success' : 'secondary'}</Caption>
            </div>
            <div className="flex flex-col gap-2">
              <Button tone="primary" disabled>Create link</Button>
              <Caption>disabled</Caption>
            </div>
            <div className="flex flex-col gap-2">
              <Button tone="primary" focus>Create link</Button>
              <Caption>focus</Caption>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex h-10 items-center gap-1">
                <IconButton icon="copy" label="Copy link" onClick={copy} />
                <IconButton icon="eye" label="Show" focus />
                <IconButton icon="revoke" label="Revoke link" onClick={() => end('expired')} disabled={life !== 'live'} />
                <IconButton icon="close" label="Dismiss" disabled />
              </div>
              <Caption>icon</Caption>
            </div>
          </div>
        </Row>

        <Row name="Status" says="Opening takes the piece.">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Chip life="live" at="23 h" />
              <Chip life="opened" at="14:06" />
              <Chip life="expired" at="Mon" />
            </div>
            <div className="grp [--c:10px]">
              <div className={`edge fade p-px ${life === 'live' ? 'bg-(--line-2)' : 'bg-(--line)'}`}>
                <div className={`edge-in fade flex h-[54px] items-center gap-4 pr-2 pl-4 ${life === 'live' ? 'bg-(--surface)' : 'bg-(--ground)'}`}>
                  <Chip life={life} at={life === 'live' ? expiry.replace(' hours', ' h').replace(' hour', ' h') : life === 'opened' ? clock(new Date()) : 'now'} />
                  <span className={`mono fade min-w-0 flex-1 truncate text-[14px] ${life === 'live' ? 'text-(--ink)' : 'text-(--faint) line-through decoration-(--line-2)'}`}>
                    {LINK_BASE}{id}<span className="text-(--faint)">#{key}</span>
                  </span>
                  <span className="mono text-[11px] text-(--faint)">made {madeAt}</span>
                  <Button icon={copied ? 'check' : 'copy'} focus={copied} onClick={copy} disabled={life !== 'live'}>{copied ? 'Copied' : 'Copy link'}</Button>
                  <IconButton icon="revoke" label="Revoke link" onClick={() => end('expired')} disabled={life !== 'live'} />
                </div>
              </div>
              <span className="piece" data-on={life === 'live'} data-gone={life !== 'live'} />
            </div>
            <div data-name="try" className="flex items-center gap-5 text-[12px] text-(--faint)">
              <span>Anyone with the full link can open it.</span>
              <span className="h-3 w-px bg-(--line)" />
              <button type="button" data-name="open-it" onClick={() => end('opened')} disabled={life !== 'live'} className="underline decoration-(--line-2) underline-offset-4 hover:text-(--ink) disabled:opacity-40">Open it as the recipient</button>
              <button type="button" data-name="expire" onClick={() => end('expired')} disabled={life !== 'live'} className="underline decoration-(--line-2) underline-offset-4 hover:text-(--ink) disabled:opacity-40">Let it expire</button>
              <button type="button" data-name="new-link" onClick={create} className="underline decoration-(--line-2) underline-offset-4 hover:text-(--ink)">New link</button>
            </div>
          </div>
        </Row>
      </div>
    </main>
  )
}
