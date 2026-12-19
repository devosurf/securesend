import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { knob } from 'spool'
import { type ReactNode, useEffect, useRef, useState } from 'react'

export const size = { w: 1440, h: 900 }

export const states = {
  written: { secret: 'DATABASE_URL=postgres://orders:k3v9-Rt2q-wM8x@db.internal:5432/orders' },
  link: { secret: 'DATABASE_URL=postgres://orders:k3v9-Rt2q-wM8x@db.internal:5432/orders', step: 'link' },
}

/*
 * Cut, on the homepage. One corner on the page is cut: the composer's. The
 * teal piece that belongs in it shows only while something is in play, the
 * field in focus or a link that has not been opened. Starting over takes it.
 */
const CSS = `
.hc {
  --ground: #08090a;
  --surface: #0d0f10;
  --raised: #15181a;
  --line: #1f2528;
  --line-2: #30383c;
  --ink: #eef2f1;
  --muted: #8f9998;
  --faint: #5c6563;
  --teal: #2fd3bd;
  --teal-hi: #72e8d6;
  --teal-ink: #021613;
  --coral: #f2806c;
  --ease: cubic-bezier(0.2, 0, 0, 1);
  font-family: "Geist Variable", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.hc .mono { font-family: "Geist Mono Variable", ui-monospace, Menlo, monospace; font-variant-numeric: tabular-nums; }
.hc .grp { position: relative; --c: 22px; --g: 3px; }
.hc .edge { clip-path: polygon(0 0, calc(100% - var(--c)) 0, 100% var(--c), 100% 100%, 0 100%); }
.hc .edge-in { clip-path: polygon(0 0, calc(100% - var(--c) + 0.42px) 0, 100% calc(var(--c) - 0.42px), 100% 100%, 0 100%); }
.hc .piece {
  position: absolute; top: calc(-1 * var(--g)); right: calc(-1 * var(--g));
  width: var(--c); height: var(--c); background: var(--teal);
  clip-path: polygon(0 0, 100% 0, 100% 100%);
  opacity: 0; transform: translate(-8px, 8px);
  transition: opacity 180ms var(--ease), transform 280ms var(--ease);
  pointer-events: none;
}
.hc .piece[data-on="true"] { opacity: 1; transform: none; }
.hc .piece[data-gone="true"] { opacity: 0; transform: translate(18px, -18px); transition-duration: 240ms, 460ms; }
.hc .fade { transition: background-color 140ms var(--ease), color 140ms var(--ease), border-color 140ms var(--ease), opacity 200ms var(--ease), transform 240ms var(--ease); }
.hc .swap { animation: hc-swap 260ms var(--ease) both; }
@keyframes hc-swap { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.hc .rise { animation: hc-rise 420ms var(--ease) both; }
@keyframes hc-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.hc .sweep { animation: hc-sweep 700ms var(--ease) both; transform-origin: left; }
@keyframes hc-sweep { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.hc textarea::placeholder { color: var(--faint); }
.hc textarea { caret-color: var(--teal); }
.hc a:focus-visible, .hc button:focus-visible { outline: 1px solid var(--ink); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .hc *, .hc *::before { transition-duration: 0ms !important; animation: none !important; }
}
`

/* ---------- the mark and the wordmark, from round 1 ---------- */

function Mark({ px }: { px: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 24 24" aria-hidden className="block shrink-0">
      <path d="M2 4H13L20 11V22H2Z" className="fill-(--ink)" />
      <path d="M14.5 2H22V9.5Z" className="fill-(--teal)" />
    </svg>
  )
}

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

function Wordmark() {
  return (
    <svg width={116} height={17} viewBox="0 0 95 14" aria-label="SecureSend" className="block shrink-0 text-(--ink)">
      {WORD.map(({ g, x }) => (
        <path key={x} d={GLYPHS[g]} transform={`translate(${x} 0)`} fill="none" stroke="currentColor" strokeWidth={2} strokeLinejoin="miter" strokeLinecap="butt" />
      ))}
    </svg>
  )
}

const ICONS = {
  copy: 'M5.5 5.5V1.75H12.25L14.25 3.75V10.5H10.5M1.75 5.5H8.5L10.5 7.5V14.25H1.75Z',
  check: 'M2.75 8.5L6.25 12L13.25 4.25',
  plus: 'M8 2.5V13.5M2.5 8H13.5',
  close: 'M4 4L12 12M12 4L4 12',
  file: 'M3 1.75H9.5L13 5.25V14.25H3Z M9.25 1.75V5.5H13',
  back: 'M6.5 3.5L2 8L6.5 12.5M2.5 8H14',
}

function Icon({ name }: { name: keyof typeof ICONS }) {
  return (
    <svg width={16} height={16} viewBox="0 0 16 16" fill="none" aria-hidden className="block shrink-0">
      <path d={ICONS[name]} stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  )
}

/* ---------- the composer ---------- */

const EXPIRY = ['1 hour', '24 hours', '72 hours'] as const
type Expiry = (typeof EXPIRY)[number]
const HOURS: Record<Expiry, number> = { '1 hour': 1, '24 hours': 24, '72 hours': 72 }
const SLUG: Record<Expiry, string> = { '1 hour': 'hour', '24 hours': 'day', '72 hours': 'three-days' }
const SLIDE: Record<Expiry, string> = { '1 hour': 'translate-x-0', '24 hours': 'translate-x-[112px]', '72 hours': 'translate-x-[224px]' }

const SAMPLE_FILES = [
  { name: 'staging.env', size: '1.2 KB' },
  { name: 'deploy-key.pem', size: '3.2 KB' },
  { name: 'orders-backup.sql.gz', size: '48 MB' },
]

function newId(n: number) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
  let id = ''
  for (let i = 0; i < n; i++) id += abc[Math.floor(Math.random() * abc.length)]
  return id
}

function Primary({ name, onClick, children, busy = false }: { name: string; onClick: () => void; children: ReactNode; busy?: boolean }) {
  return (
    <button
      type="button"
      data-name={name}
      onClick={onClick}
      disabled={busy}
      className="fade relative flex h-12 w-full items-center justify-center gap-2.5 overflow-hidden bg-(--teal) text-[15px] font-[600] tracking-[-0.01em] text-(--teal-ink) hover:bg-(--teal-hi) active:translate-y-px disabled:cursor-wait"
    >
      {busy ? <span className="sweep absolute inset-0 bg-(--teal-hi)" /> : null}
      <span key={String(children)} className="swap relative flex items-center gap-2.5">{children}</span>
    </button>
  )
}

function Quiet({ name, onClick, children }: { name: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      data-name={name}
      onClick={onClick}
      className="fade flex h-9 items-center gap-2 px-3 text-[13px] font-[550] text-(--muted) hover:bg-(--raised) hover:text-(--ink)"
    >
      {children}
    </button>
  )
}

const ANSWERS = [
  { q: 'When they open it', a: 'The secret shows in their browser and our copy is deleted. After that the link opens for nobody, you included.' },
  { q: 'Who can read it', a: 'Whoever holds the whole link. The key is the part after the #, and browsers never send that part to a server.' },
  { q: 'Sent to the wrong person', a: 'Revoke it from this browser before it is opened. If it was already opened, change the secret.' },
]

export default function HeroCut() {
  const [secret, setSecret] = useState(knob('secret', ''))
  const [files, setFiles] = useState<typeof SAMPLE_FILES>([])
  const [expiry, setExpiry] = useState<Expiry>('24 hours')
  const [step, setStep] = useState(knob('step', 'compose', { options: ['compose', 'link'] }))
  const [busy, setBusy] = useState(false)
  const [focused, setFocused] = useState(false)
  const [missing, setMissing] = useState(false)
  const [copied, setCopied] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [returned, setReturned] = useState(false)
  const [id, setId] = useState('Q7mK2xRp')
  const [key, setKey] = useState('4hT9vX0aLw2cNeP1')
  const [madeAt, setMadeAt] = useState('14:02')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const until = new Date(Date.now() + HOURS[expiry] * 3600_000).toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit' })
  const bytes = new TextEncoder().encode(secret).length
  const holds = [secret.trim() ? 'Text' : '', files.length === 1 ? '1 file' : files.length > 1 ? `${files.length} files` : ''].filter(Boolean).join(' and ') || 'Nothing'
  const link = `https://securesend.invalid/s/${id}#${key}`

  function create() {
    if (secret.trim() === '' && files.length === 0) {
      setMissing(true)
      return
    }
    setBusy(true)
    later(() => {
      setBusy(false)
      setId(newId(8))
      setKey(newId(16))
      setCopied(false)
      setMadeAt(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }))
      setStep('link')
    }, 720)
  }
  function copy() {
    navigator.clipboard?.writeText(link).catch(() => undefined)
    setCopied(true)
    later(() => setCopied(false), 2000)
  }
  function reset() {
    setLeaving(true)
    later(() => {
      setLeaving(false)
      setReturned(true)
      setStep('compose')
      setSecret('')
      setFiles([])
      setCopied(false)
      setMissing(false)
    }, 320)
  }
  function addFile() {
    const next = SAMPLE_FILES.find((f) => !files.some((g) => g.name === f.name))
    if (next) setFiles([...files, next])
    setMissing(false)
  }

  const live = step === 'link' && !leaving
  const edge = missing ? 'bg-(--coral)' : focused ? 'bg-(--ink)' : 'bg-(--line-2)'

  return (
    <main className="hc flex h-full w-full flex-col bg-(--ground) text-(--ink)">
      <style>{CSS}</style>

      <header data-name="nav" className="flex h-[88px] shrink-0 items-center justify-between px-14">
        <a href="#top" className="flex items-center gap-3" aria-label="SecureSend home">
          <Mark px={24} />
          <Wordmark />
        </a>
        <nav className="flex items-center gap-9 text-[14px] text-(--muted)">
          <a href="#how" className="fade hover:text-(--ink)">How it works</a>
          <a href="#security" className="fade hover:text-(--ink)">Security</a>
          <a href="#integrations" className="fade hover:text-(--ink)">Integrations</a>
          <a href="#self-host" className="fade hover:text-(--ink)">Self-host</a>
        </nav>
      </header>

      <div data-name="hero" className="grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_640px] gap-24 px-14 pb-14">
        <section data-name="pitch" className="flex flex-col pt-[30px]">
          <h1 className="text-[92px] leading-[0.94] font-[640] tracking-[-0.052em]">
            Send a secret.
            <br />
            <span className="text-(--muted)">It opens once.</span>
          </h1>
          <p className="mt-8 max-w-[470px] text-[18px] leading-[28px] text-(--muted)">
            Paste text or add a file. It is encrypted in this browser before it is sent, and the link opens one time. Anyone with the full link can open it.
          </p>
          <p className="mt-5 text-[13px] text-(--faint)">Free. No account.</p>

          <div data-name="answers" className="mt-auto grid grid-cols-3 gap-7">
            {ANSWERS.map((x) => (
              <div key={x.q} className="flex flex-col gap-2 border-t border-(--line-2) pt-4">
                <h2 className="text-[13px] font-[600] text-(--ink)">{x.q}</h2>
                <p className="text-[13px] leading-[19px] text-(--muted)">{x.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section data-name="composer" className="grp mt-6 flex flex-col">
          <div className={`edge fade flex-1 p-px ${live ? 'bg-(--line-2)' : edge}`}>
            <div className="edge-in flex h-full flex-col bg-(--surface)">
              {step === 'compose' ? (
                <div key="compose" className={`flex min-h-0 flex-1 flex-col ${returned ? 'swap' : ''}`}>
                  <textarea
                    data-name="secret"
                    aria-label="Secret"
                    value={secret}
                    placeholder="Paste a secret"
                    spellCheck={false}
                    onChange={(e) => {
                      setSecret(e.target.value)
                      setMissing(false)
                    }}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    className="mono block min-h-0 w-full flex-1 resize-none bg-transparent px-6 pt-6 pr-10 text-[15px] leading-[24px] text-(--ink) outline-none"
                  />

                  {files.length > 0 ? (
                    <ul data-name="files" className="flex flex-col px-4 pb-3">
                      {files.map((f) => (
                        <li key={f.name} className="swap flex h-9 items-center gap-3 px-2 text-(--muted)">
                          <Icon name="file" />
                          <span className="mono flex-1 truncate text-[13px] text-(--ink)">{f.name}</span>
                          <span className="mono text-[12px] text-(--faint)">{f.size}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${f.name}`}
                            onClick={() => setFiles(files.filter((g) => g.name !== f.name))}
                            className="fade grid size-7 place-items-center text-(--faint) hover:bg-(--raised) hover:text-(--ink)"
                          >
                            <Icon name="close" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div data-name="tools" className="flex h-12 shrink-0 items-center justify-between border-t border-(--line) px-3">
                    <Quiet name="add-files" onClick={addFile}>
                      <Icon name="plus" />
                      Add files
                    </Quiet>
                    <span className={`fade pr-3 text-[12px] ${missing ? 'text-(--coral)' : 'text-(--faint)'}`}>
                      {missing ? 'Paste a secret or add a file first.' : <span className="mono">{bytes} B</span>}
                    </span>
                  </div>

                  <div data-name="expiry" className="flex h-[68px] shrink-0 items-center justify-between border-t border-(--line) px-6">
                    <div className="flex flex-col">
                      <span className="text-[13px] font-[550]">Expires after</span>
                      <span className="text-[12px] text-(--faint)">
                        <span className="mono">{until}</span>, if nobody opens it
                      </span>
                    </div>
                    <div role="radiogroup" aria-label="Expires after" className="relative flex border border-(--line-2) p-[2px]">
                      <span aria-hidden className={`fade absolute top-[2px] left-[2px] h-8 w-[112px] bg-(--line-2) ${SLIDE[expiry]}`} />
                      {EXPIRY.map((e) => (
                        <button
                          key={e}
                          type="button"
                          role="radio"
                          data-name={SLUG[e]}
                          aria-checked={e === expiry}
                          onClick={() => setExpiry(e)}
                          className={`fade relative h-8 w-[112px] text-[13px] font-[550] ${e === expiry ? 'text-(--ink)' : 'text-(--muted) hover:text-(--ink)'}`}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="shrink-0 p-3 pt-0">
                    <Primary name="create" onClick={create} busy={busy}>{busy ? 'Encrypting' : 'Create link'}</Primary>
                  </div>
                </div>
              ) : (
                <div key="link" data-name="result" className={`flex min-h-0 flex-1 flex-col px-8 pt-9 pb-3 ${leaving ? 'opacity-0 fade' : 'rise'}`}>
                  <h2 className="text-[34px] leading-[38px] font-[620] tracking-[-0.035em]">Your link is ready.</h2>
                  <p className="mt-3 max-w-[460px] text-[15px] leading-[23px] text-(--muted)">
                    Anyone with the full link can open it, so send it only to the person it is for.
                  </p>

                  <div data-name="link" className="mt-9 border border-(--line-2) bg-(--ground) px-5 py-4">
                    <p className="mono text-[15px] leading-[25px] break-all">
                      <span className="text-(--ink)">https://securesend.invalid/s/{id}</span>
                      <span className="text-(--muted)">#{key}</span>
                    </p>
                  </div>
                  <p className="mt-3 text-[12px] leading-[18px] text-(--faint)">
                    The part after the # is the key. It stays in the link and never reaches our server.
                  </p>

                  <dl data-name="ledger" className="mt-10 flex flex-col border-t border-(--line)">
                    <div className="flex h-12 items-center justify-between border-b border-(--line) text-[14px]">
                      <dt className="text-(--muted)">Made</dt>
                      <dd className="mono text-[13px]">today {madeAt}</dd>
                    </div>
                    <div className="flex h-12 items-center justify-between border-b border-(--line) text-[14px]">
                      <dt className="text-(--muted)">Opens</dt>
                      <dd>Once, for whoever opens it first</dd>
                    </div>
                    <div className="flex h-12 items-center justify-between border-b border-(--line) text-[14px]">
                      <dt className="text-(--muted)">Expires</dt>
                      <dd className="mono text-[13px]">{until}</dd>
                    </div>
                    <div className="flex h-12 items-center justify-between border-b border-(--line) text-[14px]">
                      <dt className="text-(--muted)">Holds</dt>
                      <dd>{holds}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex flex-col gap-2">
                    <Primary name="copy" onClick={copy}>
                      <Icon name={copied ? 'check' : 'copy'} />
                      {copied ? 'Copied' : 'Copy link'}
                    </Primary>
                    <div className="flex items-center justify-center">
                      <Quiet name="another" onClick={reset}>
                        <Icon name="back" />
                        Send another
                      </Quiet>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <span className="piece" data-on={live || (focused && step === 'compose')} data-gone={leaving} />
        </section>
      </div>
    </main>
  )
}
