import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { knob } from 'spool'
import { type ReactNode, useEffect, useRef, useState } from 'react'

export const size = { w: 1440, h: 900 }

export const states = {
  written: { secret: 'STRIPE_SECRET_KEY=sk_live_51Hx9-tide-sample-2fQ8vR\nWEBHOOK_SECRET=whsec_7kF2wQ9xrP46' },
  link: { secret: 'STRIPE_SECRET_KEY=sk_live_51Hx9-tide-sample-2fQ8vR', step: 'link' },
}

/*
 * Tide, on the homepage. Things you press are keys with a lit top edge, things
 * you type into are wells pressed into the slab. Making a link folds the well
 * over like the ribbon in the mark, and the link is on the other side.
 */
const CSS = `
.ht {
  --base: #090f12;
  --slab: #0f181c;
  --well: #060a0c;
  --face: #1c272c;
  --quiet: #96a9b0;
  --dim: #63757b;
  --ink: #edf6f6;
  --tide: #64edda;
  --fault: #ff998d;
  --ease: cubic-bezier(.16,.76,.25,1);
  --rim: inset 0 1px 0 #f1ffff21, inset 0 0 0 1px #bdefff0a, 0 2px 3px #010507aa;
  --groove: inset 0 2px 5px #010405dd, 0 1px 0 #ebffff0e;
  font-family: "Geist Variable", system-ui, sans-serif;
  letter-spacing: -.012em;
  -webkit-font-smoothing: antialiased;
  color-scheme: dark;
}
.ht .mono { font-family: "Geist Mono Variable", ui-monospace, monospace; letter-spacing: -.02em; }
.ht button { cursor: pointer; transition: background .2s, color .2s, filter .22s, box-shadow .22s, transform .2s var(--ease), opacity .2s; }
.ht button:focus-visible, .ht a:focus-visible { outline: 2px solid var(--tide); outline-offset: 4px; }
.ht .slab { background: var(--slab); box-shadow: inset 0 1px 0 #f1ffff14, inset 0 0 0 1px #bdefff0d; }
.ht .well { background: var(--well); box-shadow: var(--groove); border: 1px solid #1f2b30; transition: border-color .25s, background-color .25s, box-shadow .25s; }
.ht .well:focus-within { border-color: #3fae9f; background-color: #071312; box-shadow: var(--groove), 0 0 0 4px #3de7d112; }
.ht .well.fault { border-color: #a85a52; background-color: #120c0d; }
.ht .key { background: linear-gradient(180deg, #263338, var(--face)); color: var(--ink); box-shadow: var(--rim); }
.ht .key:hover { filter: brightness(1.12); }
.ht .key:active { transform: translateY(1px); filter: none; }
.ht .primary { color: #032e2a; background: linear-gradient(#85f7e6, var(--tide) 45%, #43d5c1); box-shadow: inset 0 1.5px 0 #c6fff7, inset 0 -2px 1px #1aaf9f, 0 2px 4px #0006; font-weight: 630; }
.ht .primary:hover { filter: brightness(1.06); transform: translateY(-1px); }
.ht .primary:active, .ht .primary.done { color: var(--tide); background: #10322f; box-shadow: inset 0 2px 4px #0007, 0 1px 0 #f1ffff1a, inset 0 -1px 0 #32dec7ad; transform: translateY(1px); filter: none; }
.ht .primary.busy { cursor: wait; }
.ht .seg { box-shadow: var(--groove); background: var(--well); border: 1px solid #1f2b30; }
.ht .thumb { width: calc((100% - 10px) / 3); transition: translate .36s var(--ease); background: linear-gradient(#264440, #152f2e); box-shadow: inset 0 1px 0 #adfff324, inset 0 -1px 0 #60efd888, 0 1px 3px #0008; }
.ht .seg button[aria-checked=true] { color: #83f8e6; }
.ht .seg button:active { transform: scale(.96); }
.ht .chip { background: #142024; box-shadow: inset 0 1px 0 #f1ffff14, inset 0 0 0 1px #bdefff0d; }
.ht .live:before { content: ""; height: 7px; width: 7px; border-radius: 50%; background: var(--tide); margin-right: 2px; }
.ht textarea::placeholder { color: var(--dim); }
.ht textarea { caret-color: var(--tide); }
.ht .fold-in { animation: ht-fold 560ms var(--ease) both; transform-origin: 50% 0; }
.ht .fold-away { animation: ht-away 600ms cubic-bezier(.5,0,.75,0) both; transform-origin: 50% 0; }
@keyframes ht-away { to { opacity: 0; transform: perspective(1400px) rotateX(80deg); } }
.ht .fold-up { animation: ht-unfold 520ms var(--ease) both; transform-origin: 50% 100%; }
@keyframes ht-fold { from { opacity: 0; transform: perspective(1400px) rotateX(-78deg); } 55% { opacity: 1; } to { opacity: 1; transform: perspective(1400px) rotateX(0); } }
@keyframes ht-unfold { from { opacity: 0; transform: perspective(1400px) rotateX(78deg); } 55% { opacity: 1; } to { opacity: 1; transform: perspective(1400px) rotateX(0); } }
.ht .rise { animation: ht-rise 380ms var(--ease) both; }
@keyframes ht-rise { from { opacity: 0; transform: translateY(6px); } }
.ht .mark path { transition: transform .6s var(--ease); }
.ht .mark.turned .top { transform: translate(1px, -2px); }
.ht .mark.turned .low { transform: translate(-1px, 2px); }
@media (prefers-reduced-motion: reduce) {
  .ht *, .ht *:before { transition: none !important; animation: none !important; }
}
`

function Mark({ turned }: { turned: boolean }) {
  return (
    <svg width="34" height="34" viewBox="0 0 61 60" fill="none" aria-hidden="true" className={turned ? 'mark turned' : 'mark'}>
      <path fill="#209e94" d="M6 17 20 7l27 17a13 13 0 0 1 3 19L41 53 13 35C6 31 3 23 6 17Z" />
      <path className="top" fill="#75f4e3" d="M3 31C.5 22 4 14 12 9L22 3c5-3 11-3 16 0l16 10c-9-3-15-2-22 2L15 25c-6 4-9 7-9 12Z" />
      <path className="low" fill="#51e1cf" d="M58 29c2.5 9-1 17-9 22l-10 6c-5 3-11 3-16 0L7 47c9 3 15 2 22-2l17-10c6-4 9-7 9-12Z" />
    </svg>
  )
}

const glyphs = {
  link: <path d="M10 13.8a4.7 4.7 0 0 0 6.7 0l3.2-3.2a4.7 4.7 0 0 0-6.6-6.7l-1.6 1.6M14 10.2a4.7 4.7 0 0 0-6.7 0l-3.2 3.2a4.7 4.7 0 0 0 6.6 6.7l1.6-1.6" />,
  copy: <><rect x="8" y="8" width="13" height="13" rx="3" /><path d="M15.5 5V4.8A2.8 2.8 0 0 0 12.7 2H5a3 3 0 0 0-3 3v7.7a2.8 2.8 0 0 0 2.8 2.8H5" /></>,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 6.8V12l3.5 2" /></>,
  clip: <path d="m20 11.5-8.2 8.2a5.3 5.3 0 0 1-7.5-7.5l8.6-8.6a3.5 3.5 0 0 1 5 5l-8.6 8.6a1.8 1.8 0 0 1-2.5-2.5l7.9-7.9" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  reset: <path d="M4.2 9a8.3 8.3 0 1 1 .3 7M4 4v5.5h5.5" />,
}

function Icon({ name, px = 20 }: { name: keyof typeof glyphs; px?: number }) {
  return (
    <svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      {glyphs[name]}
    </svg>
  )
}

const EXPIRY = [
  { label: '1 hour', hours: 1, name: 'hour', thumb: 'translate-x-0' },
  { label: '24 hours', hours: 24, name: 'day', thumb: 'translate-x-full' },
  { label: '72 hours', hours: 72, name: 'three-days', thumb: 'translate-x-[200%]' },
]

const SAMPLE_FILES = [
  { name: 'staging.env', size: '1.2 KB' },
  { name: 'id_ed25519', size: '411 B' },
  { name: 'q3-payroll.xlsx', size: '2.4 MB' },
]

const ANSWERS = [
  { q: 'When they open it', a: 'It shows once in their browser and our copy is deleted. The link stops working for everyone.' },
  { q: 'Who can read it', a: 'Whoever holds the whole link. The key after the # never reaches our server.' },
  { q: 'Sent to the wrong person', a: 'Revoke it from this browser before it is opened. If it was opened, change the secret.' },
]

function newId(n: number) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
  let id = ''
  for (let i = 0; i < n; i++) id += abc[Math.floor(Math.random() * abc.length)]
  return id
}

function Key({ name, onClick, className = '', children }: { name: string; onClick: () => void; className?: string; children: ReactNode }) {
  return (
    <button type="button" data-name={name} onClick={onClick} className={`flex items-center justify-center gap-2.5 ${className}`}>
      {children}
    </button>
  )
}

export default function HeroTide() {
  const [secret, setSecret] = useState(knob('secret', ''))
  const [files, setFiles] = useState<typeof SAMPLE_FILES>([])
  const [hours, setHours] = useState(24)
  const [step, setStep] = useState(knob('step', 'compose', { options: ['compose', 'link'] }))
  const [busy, setBusy] = useState(false)
  const [missing, setMissing] = useState(false)
  const [copied, setCopied] = useState(false)
  const [moved, setMoved] = useState(false)
  const [id, setId] = useState('af37qW9x')
  const [key, setKey] = useState('Tz4mP0wLq8sRk2Vd')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms))

  const until = new Date(Date.now() + hours * 3600_000).toLocaleString('en-GB', { weekday: 'long', hour: '2-digit', minute: '2-digit' })
  const chosen = EXPIRY.find((e) => e.hours === hours) ?? EXPIRY[1]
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
      setMoved(true)
      setStep('link')
    }, 640)
  }
  function copy() {
    navigator.clipboard?.writeText(link).catch(() => undefined)
    setCopied(true)
    later(() => setCopied(false), 2000)
  }
  function reset() {
    setSecret('')
    setFiles([])
    setCopied(false)
    setMissing(false)
    setMoved(true)
    setStep('compose')
  }
  function addFile() {
    const next = SAMPLE_FILES.find((f) => !files.some((g) => g.name === f.name))
    if (next) setFiles([...files, next])
    setMissing(false)
  }

  return (
    <main className="ht flex h-full w-full flex-col bg-(--base) text-(--ink)">
      <style>{CSS}</style>

      <header data-name="nav" className="flex h-[92px] shrink-0 items-center justify-between px-14">
        <a href="#top" aria-label="SecureSend home" className="flex items-center gap-3 text-[23px] font-[600] tracking-[-0.05em]">
          <Mark turned={step === 'link'} />
          SecureSend
        </a>
        <nav className="flex items-center gap-2 text-[15px] text-(--quiet)">
          <a href="#how" className="rounded-full px-4 py-2 transition-colors hover:bg-[#a4d3d910] hover:text-(--ink)">How it works</a>
          <a href="#security" className="rounded-full px-4 py-2 transition-colors hover:bg-[#a4d3d910] hover:text-(--ink)">Security</a>
          <a href="#integrations" className="rounded-full px-4 py-2 transition-colors hover:bg-[#a4d3d910] hover:text-(--ink)">Integrations</a>
          <a href="#self-host" className="rounded-full px-4 py-2 transition-colors hover:bg-[#a4d3d910] hover:text-(--ink)">Self-host</a>
        </nav>
      </header>

      <section data-name="pitch" className="grid shrink-0 grid-cols-[minmax(0,1fr)_420px] items-end gap-16 px-14 pt-8">
        <h1 className="text-[96px] leading-[0.95] font-[520] tracking-[-0.062em]">
          Send a secret
          <br />
          that opens <span className="text-(--tide)">once.</span>
        </h1>
        <div className="flex flex-col gap-3 pb-2">
          <p className="text-[18px] leading-[28px] text-(--quiet)">
            Paste text or add a file. It is encrypted in this browser before it leaves. Anyone with the full link can open it, one time.
          </p>
          <p className="text-[14px] text-(--dim)">Free. No account.</p>
        </div>
      </section>

      <section data-name="tool" className="slab mx-14 mt-11 grid h-[392px] shrink-0 grid-cols-[minmax(0,1fr)_400px] gap-3 rounded-[30px] p-3">
        {step === 'compose' ? (
          <div key="compose" data-name="secret-well" className={`well flex min-h-0 flex-col rounded-[22px] ${missing ? 'fault' : ''} ${busy ? 'fold-away' : moved ? 'fold-up' : ''}`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              addFile()
            }}
          >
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
              className="mono block min-h-0 w-full flex-1 resize-none bg-transparent px-6 pt-5 text-[17px] leading-[28px] text-(--ink) outline-none"
            />
            <div data-name="attach" className="flex h-[60px] shrink-0 items-center gap-2 px-3">
              <Key name="add-files" onClick={addFile} className="key h-10 rounded-[12px] px-4 text-[14px] font-[540]">
                <Icon name="clip" px={17} />
                Add files
              </Key>
              {files.map((f) => (
                <span key={f.name} className="chip rise flex h-10 items-center gap-2 rounded-[12px] pr-1.5 pl-3.5 text-[13px]">
                  <span className="mono text-(--ink)">{f.name}</span>
                  <span className="mono text-(--dim)">{f.size}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${f.name}`}
                    onClick={() => setFiles(files.filter((g) => g.name !== f.name))}
                    className="grid size-7 place-items-center rounded-[8px] text-(--quiet) hover:bg-[#a4d3d914] hover:text-(--ink)"
                  >
                    <Icon name="close" px={14} />
                  </button>
                </span>
              ))}
              <span className={`ml-auto pr-3 text-[13px] transition-colors ${missing ? 'text-(--fault)' : 'text-(--dim)'}`}>
                {missing ? 'Paste a secret or add a file first.' : files.length === 0 ? 'or drop a file here' : ''}
              </span>
            </div>
          </div>
        ) : (
          <div key="link" data-name="link-well" className={`well flex min-h-0 flex-col justify-between rounded-[22px] px-7 pt-6 pb-6 ${moved ? 'fold-in' : ''}`}>
            <div className="flex items-center gap-2">
              <span className="chip live inline-flex h-8 items-center gap-2 rounded-full px-3.5 text-[13px] font-[520] text-(--tide)">Live</span>
              <span className="chip inline-flex h-8 items-center gap-2 rounded-full px-3.5 text-[13px] text-(--quiet)">Opens once</span>
              <span className="chip inline-flex h-8 items-center gap-2 rounded-full px-3.5 text-[13px] text-(--quiet)">
                <Icon name="clock" px={14} />
                <span className="mono">{until}</span>
              </span>
            </div>
            <p data-name="link" className="mono text-[26px] leading-[38px] break-all">
              <span className="text-(--ink)">https://securesend.invalid/s/{id}</span>
              <span className="text-(--tide)">#{key}</span>
            </p>
            <p className="max-w-[560px] text-[14px] leading-[21px] text-(--quiet)">
              The part after the # is the key. It never reaches our server, so send the whole link only to the person it is for.
            </p>
          </div>
        )}

        <div data-name="controls" className="flex min-h-0 flex-col gap-4 p-3 pt-4">
          {step === 'compose' ? (
            <div key="choose" className={`flex flex-1 flex-col ${moved ? 'rise' : ''}`}>
              <div className="mb-3 flex items-center gap-2 text-[15px] font-[500] text-[#d3dfe1]">
                <span className="text-(--quiet)"><Icon name="clock" px={17} /></span>
                Expires in
              </div>
              <div role="radiogroup" aria-label="Expires in" className="seg relative isolate grid h-[54px] grid-cols-3 rounded-[16px] p-[5px]">
                <span aria-hidden className={`thumb absolute top-[5px] bottom-[5px] left-[5px] -z-10 rounded-[11px] ${chosen.thumb}`} />
                {EXPIRY.map((e) => (
                  <button
                    key={e.name}
                    type="button"
                    role="radio"
                    data-name={e.name}
                    aria-checked={e.hours === hours}
                    onClick={() => setHours(e.hours)}
                    className="rounded-[11px] text-[15px] font-[510] text-(--quiet) hover:text-(--ink)"
                  >
                    {e.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-[14px] text-(--dim)">
                If nobody opens it by <span className="mono text-(--quiet)">{until}</span>, it is gone.
              </p>
              <Key name="create" onClick={create} className={`primary mt-auto h-16 rounded-[18px] text-[18px] tracking-[-0.02em] ${busy ? 'busy done' : ''}`}>
                <span key={String(busy)} className="rise flex items-center gap-2.5">
                  <Icon name="link" />
                  {busy ? 'Encrypting' : 'Create link'}
                </span>
              </Key>
            </div>
          ) : (
            <div key="share" className={`flex flex-1 flex-col ${moved ? 'rise' : ''}`}>
              <h2 className="text-[30px] leading-[36px] font-[540] tracking-[-0.045em]">Your link is ready.</h2>
              <p className="mt-2 text-[15px] leading-[23px] text-(--quiet)">Copy it and send it. The first person to open it is the only one who will see it.</p>
              <div className="mt-auto flex flex-col gap-3">
                <Key name="copy" onClick={copy} className={`primary h-16 rounded-[18px] text-[18px] tracking-[-0.02em] ${copied ? 'done' : ''}`}>
                  <span key={String(copied)} className="rise flex items-center gap-2.5">
                    <Icon name={copied ? 'check' : 'copy'} />
                    {copied ? 'Copied' : 'Copy link'}
                  </span>
                </Key>
                <Key name="another" onClick={reset} className="key h-12 rounded-[14px] text-[15px] font-[540]">
                  <Icon name="reset" px={17} />
                  Send another
                </Key>
              </div>
            </div>
          )}
        </div>
      </section>

      <section data-name="answers" className="mt-auto grid grid-cols-3 gap-10 px-14 pb-11">
        {ANSWERS.map((x) => (
          <div key={x.q} className="flex flex-col gap-1.5">
            <h2 className="text-[15px] font-[560] text-[#d3dfe1]">{x.q}</h2>
            <p className="text-[14px] leading-[21px] text-(--quiet)">{x.a}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
