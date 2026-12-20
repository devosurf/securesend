import { useRef, useState } from "react"
import "kit/explore/identity/quiet/fonts.css"

export const size = { w: 1440, h: 900 }

const sample = "The key is under the blue flowerpot."
const link = "https://securesend.invalid/s/p9Rk#one-look"

function Knot() {
  return (
    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 42 42" fill="none">
      <path d="M4 28C11 37 26 23 32 16C44 1 11 4 14 14C16 20 34 22 28 31C24 37 9 37 12 26C14 17 26 12 37 16" stroke="#77e6ce" strokeWidth="3.7" strokeLinecap="round" />
    </svg>
  )
}

function Thread() {
  return (
    <svg aria-hidden="true" className="thread" width="276" height="58" viewBox="0 0 276 58" fill="none">
      <path d="M3 32C59 15 147 40 202 27C236 19 246 -7 219 9C202 19 188 52 208 48C223 45 196 7 184 14C170 24 226 41 273 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

function Menu({ name, children }: { name: string; children: string }) {
  return (
    <details name="about-thread" onBlur={event => {event.currentTarget.open = false}}>
      <summary>{name}</summary>
      <p>{children}</p>
    </details>
  )
}

export default function OneLook() {
  const [message, setMessage] = useState("")
  const [file, setFile] = useState("")
  const [expiry, setExpiry] = useState("24 hours")
  const [phase, setPhase] = useState<"write" | "ready" | "copied" | "manual">("write")
  const picker = useRef<HTMLInputElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const address = useRef<HTMLInputElement>(null)
  const writing = phase === "write"

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setPhase("copied")
    } catch {
      address.current?.select()
      setPhase("manual")
    }
  }

  return (
    <div className="one-look" data-phase={phase}>
      <style>{`
        .one-look {
          --mint: #77e6ce; --paper: #f5f6f4; --ground: #101213; --soft: #a7adad;
          background: var(--ground); color: var(--paper); color-scheme: dark;
          min-height: 100%; height: 900px; font: 450 16px/1.5 "Inter Tight",sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .one-look * { box-sizing: border-box }
        .one-look :where(h1,p) { margin: 0 }
        .one-look :where(button,textarea,select,input) { font: inherit; background: none; color: inherit; border: 0; padding: 0 }
        .one-look :where(button,select,summary) { cursor: pointer }
        .one-look :focus-visible { outline: 2px solid var(--mint); outline-offset: 4px }
        .one-look header,.one-look nav,.one-look .wordmark,.one-look .row,.one-look button,.one-look label,.one-look .privacy {
          display:flex; align-items:center;
        }
        .one-look header { justify-content: space-between; padding: 32px 64px }
        .one-look .wordmark { gap: 7px; font: 750 25px/1 "Bricolage Grotesque"; letter-spacing: -.035em }
        .one-look nav { gap: 36px; font-size: 15px; color: #d7dddc }
        .one-look details { position: relative }
        .one-look summary { list-style: none }
        .one-look summary::-webkit-details-marker { display:none }
        .one-look details p {
          position: absolute; top: 36px; right: 0; width: 246px; padding: 20px; z-index: 1;
          background: #202324; border-radius: 18px; font-size: 15px;
        }
        .one-look main { text-align: center; padding-top: 106px }
        .one-look h1 { font: 655 86px/1.08 "Bricolage Grotesque"; letter-spacing: -.03em; word-spacing: .03em }
        .one-look h1 span { color: var(--mint); position: relative; white-space: nowrap }
        .one-look .thread { position:absolute; right:-18px; top: 83px; pointer-events: none }
        .one-look:has(.draft:focus) .thread path {
          d:path("M3 32C49 22 107 29 144 32C166 34 174 32 185 29C204 24 205 20 220 20C232 20 241 27 251 27C261 27 266 24 273 18")
        }
        .one-look:not([data-phase="write"]) .thread path {
          d:path("M3 32C59 15 147 36 202 27C242 20 250 -10 221 9C197 25 183 54 210 48C232 44 185 0 175 13C165 29 229 44 273 18")
        }
        .one-look .intro { font-size: 20px; letter-spacing: -.018em; color: #b6bdbd; margin-top: 48px }
        .one-look .composer {
          display: flex; flex-direction: column; width: 662px; height: 244px; text-align: left;
          border-radius: 30px; background: #1b1e20; border: 1px solid #34393a; margin: 43px auto 0;
          padding: 24px 18px 18px 26px; font-size: 15px;
        }
        .one-look .composer:has(.draft:focus) { border-color: #589e92 }
        .one-look .editor { flex: 1; position: relative; margin-bottom: 14px }
        .one-look .draft {
          width: 100%; height: 100%; resize: none; position: absolute; inset: 0; outline: none;
          padding: 2px 6px 0 2px; font-size: 19px; line-height: 1.45; font-weight: 400;
        }
        .one-look .draft::placeholder { opacity:1; color:#92999e }
        .one-look .sample { position: absolute; right: 6px; top: 5px; font-size: 14px; color: var(--soft); gap: 7px }
        .one-look .row { gap: 28px }
        .one-look button,.one-look label { gap: 9px; color: #d4d8da; font-weight: 500; white-space: nowrap }
        .one-look :where(summary,button,label):hover { color:var(--mint) }
        .one-look label { position:relative }
        .one-look label:focus-within { outline:2px solid var(--mint); outline-offset:4px }
        .one-look select { position:absolute; inset:0; opacity:0; width:100% }
        .one-look option { background:#1b1e20; color:white }
        .one-look .file { align-self: flex-start; margin: 0 0 14px; padding: 6px 12px; background:#282f30; border-radius:14px }
        .one-look .file span { max-width:500px; overflow:hidden; text-overflow:ellipsis }
        .one-look .action {
          margin-left:auto; background:var(--mint); color:#0a2825; border-radius:30px; height:52px;
          justify-content:center; min-width:156px; font: 680 17px/1 "Bricolage Grotesque"; letter-spacing:-.025em; gap:15px;
        }
        .one-look .action:disabled { background:#456762; color:#bdcdc9; cursor:default }
        .one-look .action:hover:not(:disabled) { background:#a1f2de }
        .one-look .privacy { justify-content:center; gap:7px; margin-top:23px; color:#979fa1; font-size:14px }
        .one-look .ready { font: 620 27px "Bricolage Grotesque"; letter-spacing:-.04em }
        .one-look .address { width:100%; margin-top:20px; color:var(--mint); font: 16px "JetBrains Mono" }
        .one-look .result { margin-top:auto }
        .one-look .note { margin-top: 9px; color: var(--soft) }
        @media (prefers-reduced-motion:no-preference) {
          .one-look .thread path { transition: d .52s cubic-bezier(.16,.76,.32,1) }
          .one-look .composer,.one-look button,.one-look .action svg { transition: border-color .2s, color .2s, background-color .2s, transform .2s }
          .one-look .action:hover:not(:disabled) svg { transform:translateX(3px) }
          .one-look .action:active:not(:disabled) { transform:scale(.97) }
        }
      `}</style>
      <header data-name="top">
        <div className="wordmark"><Knot />securesend</div>
        <nav>
          <Menu name="Security">Your browser encrypts the secret. Anyone with the full link can open it once.</Menu>
          <Menu name="Integrations">Share secrets from Slack, your terminal or the Mac app.</Menu>
          <Menu name="Self-host">Run SecureSend on your own server with Docker and Postgres.</Menu>
        </nav>
      </header>
      <main data-name="send">
        <h1 data-name="headline">One link. <span>One look.<Thread /></span></h1>
        <p className="intro">Share a message or file that opens just once.</p>
        <section className="composer" data-name="composer" onDragOver={event => event.preventDefault()} onDrop={event => {
          event.preventDefault()
          if (writing && event.dataTransfer.files[0]) setFile(event.dataTransfer.files[0].name)
        }}>
          {writing ? (
            <>
              <div className="editor">
                <textarea data-name="secret" className="draft" ref={field} aria-label="Secret" value={message} onChange={event => setMessage(event.target.value)} placeholder="Paste your secret here" spellCheck={false} />
                {!message && !file && (
                  <button className="sample" data-name="sample" onClick={() => {setMessage(sample); field.current?.focus()}}>
                    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="7" y="2" width="6" height="4" rx="1.5" /><path d="M7 4H5Q3 4 3 6V16Q3 18 5 18H15Q17 18 17 16V6Q17 4 15 4H13M7 10H13M7 13H11" />
                    </svg>
                    Paste sample
                  </button>
                )}
              </div>
              {file && <button className="file" aria-label="Remove file" onClick={() => setFile("")}><span>{file}</span> ×</button>}
              <div className="row">
                <input hidden ref={picker} type="file" onChange={event => {
                  const picked = event.target.files?.[0]
                  if (picked) setFile(picked.name)
                  event.target.value = ""
                }} />
                <button data-name="attach" onClick={() => picker.current?.click()}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="m20 11-8.5 8.5a5.6 5.6 0 0 1-8-8L13 2a3.7 3.7 0 0 1 5.3 5.3l-9.6 9.6a1.8 1.8 0 0 1-2.6-2.6L15 5.4" />
                  </svg>
                  {file ? "Replace" : "Attach"}
                </button>
                <label>
                  <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <circle cx="10" cy="10" r="8" /><path d="M10 5.5V10L13 12" />
                  </svg>
                  {expiry}
                  <svg aria-hidden="true" width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m1 1 5 5 5-5" /></svg>
                  <select data-name="expiry" aria-label="Expire after" value={expiry} onChange={event => setExpiry(event.target.value)}>
                    <option>15 minutes</option><option>1 hour</option><option>24 hours</option>
                  </select>
                </label>
                <button data-name="create" className="action" disabled={!message.trim() && !file} onClick={() => {
                  setMessage(""); setFile(""); setPhase("ready")
                }}>
                  Create link
                  <svg aria-hidden="true" width="21" height="21" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 11H19M12 4L19 11 12 18" />
                  </svg>
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="ready">Your link is ready.</p>
              <input ref={address} className="address" aria-label="One-time link" readOnly value={link} onClick={event => event.currentTarget.select()} />
              <p className="note" role="status">{phase === "manual" ? "Copy the selected link with your keyboard." : "Anyone with the full link can open it once."}</p>
              <div className="row result">
                <button data-name="reset" onClick={() => {setExpiry("24 hours"); setPhase("write")}}>Start over</button>
                <button data-name="copy" className="action" onClick={copy}>{phase === "copied" ? "Copied ✓" : "Copy link"}</button>
              </div>
            </>
          )}
        </section>
        <p className="privacy">
          <svg aria-hidden="true" width="15" height="16" viewBox="0 0 16 17" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="2.5" y="7" width="11" height="8" rx="2" /><path d="M5 7V5a3 3 0 0 1 6 0V7M8 10v2" />
          </svg>
          {writing ? "Encrypted in your browser" : "Expires in " + expiry}
        </p>
      </main>
    </div>
  )
}
