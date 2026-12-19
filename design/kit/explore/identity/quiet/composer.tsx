import { useRef, useState } from "react"

const sample = "https://send.invalid/s/K3prQy#b6qFeLm32pRQ"
const glyphs = {
  plus: <path d="M8 3.4v9.2M3.4 8h9.2" />,
  down: <path d="M4 6.5 8 10.5 12 6.5" />,
  close: <path d="m4 4 8 8m0-8-8 8" />,
  lock: <>
    <rect height="6.6" rx="1.5" width="10" x="3" y="7.15" />
    <path d="M5.6 7.15V5.3a2.4 2.4 0 0 1 4.8 0v1.85" />
  </>
}

function Icon({ name }: { name: keyof typeof glyphs }) {
  return <svg aria-hidden="true" width="11" height="11" viewBox="0 0 16 16" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" fill="none">
    {glyphs[name]}
  </svg>
}

function Expiry({ value, change }: { value: string; change: (choice: string) => void }) {
  const [open, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    toggle(false)
    trigger.current?.focus()
  }
  return <div className="expiry" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) toggle(false)
  }} onKeyDown={event => { if (event.key === "Escape") close() }}>
    <button ref={trigger} data-name="expiry" aria-expanded={open} onClick={() => toggle(!open)}>
      expires in {value}<Icon name="down" />
    </button>
    {open && <div className="choices">
      {["1 hour", "24 hours", "72 hours"].map(time =>
        <button key={time} data-name={time.replace(" ", "-")} aria-pressed={value === time} onClick={() => { change(time); close() }}>{time}</button>
      )}
    </div>}
  </div>
}

type Receipt = { expires: string; locked: boolean }

function Composer({ send }: { send: (receipt: Receipt) => void }) {
  const [note, setNote] = useState("")
  const [file, attach] = useState("")
  const [pair, setPair] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [lock, setLock] = useState<string | null>(null)
  const [expires, change] = useState("24 hours")
  const [drag, setDrag] = useState(false)
  const ready = Boolean(note.trim() || file || username || password) && lock !== ""
  function create() {
    if (ready) send({ expires, locked: lock !== null })
  }
  return <section className="composer" data-name="composer" onKeyDown={event => {
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") create()
  }}>
    <div className="panel" data-drag={drag} onDragOver={event => {
      event.preventDefault()
      setDrag(true)
    }} onDragLeave={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) setDrag(false)
    }} onDrop={event => {
      event.preventDefault()
      setDrag(false)
      if (event.dataTransfer.files.length) attach("notes.txt")
    }}>
      <textarea data-name="secret" aria-label="Secret" placeholder="Paste the secret you need to send" spellCheck={false}
        value={note} onChange={event => setNote(event.target.value)} />
      {pair && <div className="row">
        <input data-name="username" aria-label="Username" autoComplete="off" placeholder="Paste the username"
          value={username} onChange={event => setUsername(event.target.value)} />
        <input data-name="password" aria-label="Password" type="password" autoComplete="new-password" placeholder="Paste the password"
          value={password} onChange={event => setPassword(event.target.value)} />
        <button aria-label="Remove credentials" onClick={() => { setPair(false); setUsername(""); setPassword("") }}><Icon name="close" /></button>
      </div>}
      <div className="add">
        {drag ? <span className="accent">Drop the file to attach it</span> : <>
          {!pair && <button data-name="credentials" onClick={() => setPair(true)}><Icon name="plus" />Add a username and password</button>}
          {file
            ? <button data-name="remove" aria-label="Remove file" onClick={() => attach("")}>{file}<Icon name="close" /></button>
            : <button data-name="attach" onClick={() => attach("notes.txt")}><Icon name="plus" />Attach a file, or drop one here</button>}
        </>}
      </div>
      {lock !== null && <div className="row">
        <Icon name="lock" />
        <input data-name="passphrase" aria-label="Link password" type="password" autoComplete="new-password"
          placeholder="Set a password they'll need to open it" value={lock} onChange={event => setLock(event.target.value)} />
        <button aria-label="Remove password" onClick={() => setLock(null)}><Icon name="close" /></button>
      </div>}
      <div className="bar">
        <Expiry value={expires} change={change} />
        {lock === null && <button data-name="lock" onClick={() => setLock("")}><Icon name="lock" />Ask for a password</button>}
        <button className="primary" data-name="create" disabled={!ready} onClick={create}>Create link</button>
      </div>
    </div>
    {lock !== null && <p className="hint">We never see this password, so we can't check it or reset it. Send it to them some other way.</p>}
  </section>
}

function Result({ receipt, reset }: { receipt: Receipt; reset: () => void }) {
  const [copied, setCopied] = useState(false)
  return <section className="receipt" data-name="receipt">
    <h2>Your link is ready.</h2>
    <p>Send it however you normally talk to them. Paste the whole thing, the part after the hash is the key.</p>
    <div className="panel">
      <input aria-label="One-time link" value={sample} readOnly onFocus={event => event.target.select()} />
      <button className="primary" data-name="copy" onClick={() => setCopied(true)}>{copied ? "Copied" : "Copy link"}</button>
    </div>
    {receipt.locked && <p>Send the password separately.</p>}
    <p className="hint">It opens once. After that it's gone, including for you. It expires in {receipt.expires}.</p>
    <button data-name="reset" onClick={reset}>Send another</button>
  </section>
}

export function Fold() {
  const [receipt, send] = useState<Receipt | null>(null)
  return <main className="fold" data-name="fold">
    {receipt ? <Result receipt={receipt} reset={() => send(null)} /> : <>
      <div className="intro" data-name="intro">
        <h1>Send a secret<br />that <span className="accent">disappears.</span></h1>
        <p>Type it, paste it, or drop a file in. It's locked in this browser before it goes anywhere.</p>
      </div>
      <Composer send={send} />
    </>}
  </main>
}
