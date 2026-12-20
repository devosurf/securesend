import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useRef, useState } from "react"

export const size = { w: 1440, h: 900 }

const topics = {
  Integrations: "Create a link from Slack, your terminal or the Mac menu bar.",
  Security: "Your browser encrypts the secret before it leaves this device. The key stays in the link. Anyone with the full link can open it.",
  "Self-host": "Run SecureSend on your own server with Docker and Postgres.",
}

function Beam() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 88" width="24" height="88" fill="none">
      <path d="M1 3Q12 3 12 12Q12 3 23 3M12 12V76M1 85Q12 85 12 76Q12 85 23 85" stroke="currentColor" strokeWidth="5" />
    </svg>
  )
}

function Header() {
  const [topic, show] = useState<keyof typeof topics | null>(null)
  return (
    <header data-name="header">
      <strong>
        <svg aria-hidden="true" width="32" height="30" fill="none" viewBox="0 0 32 30">
          <path d="M1 4L19 15L1 26L5 15Z" fill="currentColor" />
          <path d="M15 2Q23 2 23 9Q23 2 31 2M23 9V21M15 28Q23 28 23 21Q23 28 31 28" stroke="currentColor" strokeWidth="3.5"/>
        </svg>
        SecureSend
      </strong>
      <nav onKeyDown={e => { if (e.key === "Escape") show(null) }} onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(null)
      }}>
        {(["Integrations", "Security", "Self-host"] as const).map(item =>
          <button key={item} aria-expanded={topic === item} onClick={() => show(topic === item ? null : item)}>
            {item}
          </button>
        )}
        {topic && <aside key={topic}>{topics[topic]}</aside>}
      </nav>
    </header>
  )
}

export default function Caret() {
  const input = useRef<HTMLTextAreaElement>(null)
  const [message, write] = useState("")
  const [file, attach] = useState("")
  const [expiry, change] = useState("24 hours")
  const [sent, send] = useState(false)
  const [copied, copy] = useState(false)
  const ready = Boolean(message.trim() || file)

  function create() {
    if (!ready) {
      input.current?.focus()
      return
    }
    write("")
    attach("")
    send(true)
  }

  return (
    <main className="caret-page">
      <style>{styles}</style>
      <Header />
      <section data-name="hero">
        <h1>{sent ? "Copy the " : "Send a "}<span>{sent ? "link" : "secret"}<Beam /></span></h1>
        <p>{sent ? "Anyone with the full link can open it." : "Share text or a file in an encrypted link that opens once."}</p>
      </section>
      {sent ? (
        <div className="editor result" data-name="result" aria-live="polite">
          <input aria-label="One-time link" value="https://send.invalid/s/8r2k#Xpj43q" readOnly onFocus={e => e.currentTarget.select()} />
          <p>Expires in {expiry} or on first open.</p>
          <div className="bar">
            <button data-name="reset" onClick={() => {
              send(false)
              copy(false)
              change("24 hours")
            }}>
              <svg width="17" height="17" viewBox="0 0 20 20"><path d="M3 10H17M10 3V17"/></svg>
              New secret
            </button>
            <button className="action" data-name="copy" onClick={() => copy(true)}>
              {copied ? "Copied" : "Copy link"}
              <svg width="18" height="18" viewBox="0 0 20 20">
                {copied ? <path d="M3 10L8 15L17 5"/> : <path d="M7 6H17V18H7ZM13 3H3V14"/>}
              </svg>
            </button>
          </div>
        </div>
      ) : (
        <div className="editor" data-name="editor"
          onKeyDown={e => {
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
              e.preventDefault()
              create()
            }
          }}
          onDragOver={e => e.preventDefault()}
          onDrop={e => {
            if (e.dataTransfer.files[0]) {
              e.preventDefault()
              attach(e.dataTransfer.files[0].name)
            }
          }}
        >
          <textarea data-name="secret" ref={input} placeholder="Type or paste a secret" aria-label="Secret" spellCheck={false}
            value={message} onChange={e => write(e.target.value)} />
          {file && <button className="file" aria-label="Remove file" data-name="remove" onClick={() => attach("")}>
            <span>{file}</span>
            <svg width="14" height="14" viewBox="0 0 16 16"><path d="M3 3L13 13M13 3L3 13"/></svg>
          </button>}
          <div className="bar">
            <button data-name="paste" onClick={() => {
              write(message + "Guest Wi-Fi: midnight-coral-28")
              input.current?.focus()
            }}>
              <svg width="18" height="18" viewBox="0 0 20 20"><path d="M6 4H5Q3 4 3 6V16Q3 18 5 18H15Q17 18 17 16V6Q17 4 15 4H14"/><rect x="7" y="2" width="6" height="4" rx="1"/></svg>
              Paste
            </button>
            <button data-name="attach" onClick={() => attach(file ? "" : "guest-pass.pdf")}>
              <svg width="18" height="18" viewBox="0 0 20 20"><path d="M17 9L9 17A4.5 4.5 0 0 1 2.64 10.64L11 2.28A3 3 0 0 1 15.24 6.52L7 14.76A1.5 1.5 0 0 1 4.88 12.64L12 5.52"/></svg>
              {file ? "Detach" : "Attach"}
            </button>
            <label>
              <svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="7.5"/><path d="M10 6V10L13 12"/></svg>
              {expiry}
              <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 4.5L6 8L10 4.5"/></svg>
              <select aria-label="Link expires in" data-name="expiry" value={expiry} onChange={e => change(e.currentTarget.value)}>
                <option>15 minutes</option><option>1 hour</option><option>24 hours</option>
              </select>
            </label>
            <button data-name="create" aria-keyshortcuts="Control+Enter Meta+Enter" className="action" onClick={create}>
              Create link
              <kbd aria-label="Command Enter">
                <svg width="13" height="13" viewBox="0 0 16 16">
                  <path d="M5.5 5.5H3.5A2 2 0 1 1 5.5 3.5V12.5A2 2 0 1 1 3.5 10.5H12.5A2 2 0 1 1 10.5 12.5V3.5A2 2 0 1 1 12.5 5.5Z"/>
                </svg>
                <svg width="14" height="14" viewBox="0 0 16 16"><path d="M14 3V10H2M6 6L2 10L6 14"/></svg>
              </kbd>
            </button>
          </div>
        </div>
      )}
    </main>
  )
}

const styles = `
.caret-page {
  --ink:#f2f5f5; --base:#0c0e10; --panel:#15181c; --edge:#36393d; --fresh:#45e6cb;
  background:var(--base); color:var(--ink); color-scheme:dark; height:900px;
  font:450 14px/1.5 "Geist Variable",sans-serif; letter-spacing:-.02em;
}
.caret-page header, .caret-page nav, .caret-page strong, .caret-page .bar, .caret-page button, .caret-page label, .caret-page kbd {
  display:flex; align-items:center;
}
.caret-page header {padding:32px 64px; justify-content:space-between}
.caret-page strong {font-weight:660; font-size:21px; letter-spacing:-.04em; gap:10px}
.caret-page strong svg {color:var(--fresh)}
.caret-page nav {gap:34px; position:relative; color:#b5bbbf; font-size:15px}
.caret-page button,.caret-page label {gap:8px;cursor:pointer;transition:background .16s,color .16s,transform .16s}
.caret-page button:hover,.caret-page [aria-expanded=true] {color:var(--ink)}
.caret-page button:active {transform:scale(.97)}
.caret-page :focus-visible:not(textarea, select), .caret-page label:focus-within {outline:2px solid var(--fresh);outline-offset:3px}
.caret-page aside {position:absolute; right:0;top:40px;width:300px;padding:18px;border:1px solid var(--edge);
  background:var(--panel);border-radius:8px;animation:caret-in .2s ease-out;z-index:1}
.caret-page section {text-align:center; margin:124px auto 44px}
.caret-page h1 {font-size:84px; line-height:1.13; font-weight:622; letter-spacing:-.048em;word-spacing:.075em; padding-right:14px}
.caret-page h1 span {isolation:isolate; display:inline-block; position:relative;color:var(--fresh)}
.caret-page h1 span:before {content:"";position:absolute; inset:3px -12px 3px -8px; background:#103833;
  transform-origin:right;transition:transform .32s cubic-bezier(.19,1,.22,1);z-index:-1}
.caret-page h1 svg {position:absolute;top:3px;right:-24px}
.caret-page:has(textarea:focus) h1 span:before {transform:scaleX(0)}
.caret-page section p {margin-top:22px; color:#aab1b6; font-size:18px; font-weight:425; letter-spacing:-.023em}
.caret-page .editor {width:694px;height:244px; margin:auto; padding:24px 16px 16px; background:var(--panel); border:1px solid var(--edge);
  border-radius:14px;display:flex;flex-direction:column;transition:border-color .2s}
.caret-page .editor:has(textarea:focus) {border-color:#35887e}
.caret-page textarea,.caret-page input {font:425 16px/1.58 "Geist Mono Variable",monospace;letter-spacing:-.03em;
  resize:none;outline:none;flex:auto; margin:0 10px 12px;caret-color:var(--fresh)}
.caret-page textarea::placeholder {color:#8f969e}
.caret-page .bar {gap:6px; color:#bcc2c7}
.caret-page .bar svg,.caret-page .file svg {fill:none; stroke:currentColor;stroke-width:1.55;stroke-linecap:round;stroke-linejoin:round}
.caret-page .bar button,.caret-page label,.caret-page .file {padding:0 10px; height:38px; border-radius:7px; font-weight:500}
.caret-page .bar button:hover,.caret-page label:hover {background:#23272c; color:var(--ink)}
.caret-page [data-name=attach] {width:92px}
.caret-page label {position:relative;margin-left:12px}
.caret-page label:before {content:"";height:16px; width:1px; background:var(--edge);position:absolute;left:-9px}
.caret-page select {position:absolute;inset:0;opacity:0;cursor:pointer}
.caret-page .bar .action {margin-left:auto;justify-content:center;min-width:164px;background:var(--fresh);color:#082620; padding:0 14px 0 18px;font-size:15px;
  gap:16px;height:44px;font-weight:625;letter-spacing:-.025em}
.caret-page .bar .action:hover {background:#78f3dc;color:#082620}
.caret-page kbd {gap:3px; background:#092a2520;padding:5px;border-radius:4px; color:#154b43}
.caret-page kbd svg {transition:transform .16s}
.caret-page .action:hover kbd svg:last-child {transform:translateY(1px)}
.caret-page .file {align-self:flex-start; margin:0 10px 10px; background:#272c30;height:32px;color:#cdd5d9;animation:caret-in .2s ease-out}
.caret-page .file span {max-width:455px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis}
.caret-page .result {animation:caret-in .24s ease-out}
.caret-page .result input {flex:none;margin-top:12px; font-size:21px; color:var(--fresh)}
.caret-page .result p {color:#aab1b6; margin:0 10px auto}
@keyframes caret-in { from {opacity:0;transform:translateY(5px)} }
@media(prefers-reduced-motion:reduce) {.caret-page *, .caret-page h1 span:before {transition:none!important;animation:none!important}}
`
