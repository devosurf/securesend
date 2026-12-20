import { useState, useRef } from "react"
import "kit/explore/identity/quiet/fonts.css"

export const size = { w: 1440, h: 900 }

function Masthead() {
  const [detail, open] = useState("")
  return (
    <header data-name="masthead">
      <strong>
        <svg width="35" height="32" viewBox="0 0 35 32" aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" d="M0 6Q0 2 4 2H12Q14 2 16 4L19 7H31Q35 7 35 11V26Q35 30 31 30H4Q0 30 0 26ZM6 16L26 11L20 26L16 20L22 15L14 19Z" />
        </svg>
        SecureSend
      </strong>
      <nav onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) open("")
      }} onKeyDown={e => { if (e.key === "Escape") open("") }}>
        <button aria-expanded={detail === "Security"} onClick={() => open(detail === "Security" ? "" : "Security")}>Security</button>
        <button aria-expanded={detail === "Integrations"} onClick={() => open(detail === "Integrations" ? "" : "Integrations")}>Integrations</button>
        <button aria-expanded={detail === "Self-host"} onClick={() => open(detail === "Self-host" ? "" : "Self-host")}>Self-host</button>
        {detail && <aside key={detail}>
          {detail === "Security" && "The secret is encrypted here in your browser. The key travels in the link, so anyone with the full link can open it."}
          {detail === "Integrations" && "You can also send secrets from Slack, your Mac menu bar or the command line."}
          {detail === "Self-host" && "Run SecureSend on your own domain with Docker and Postgres."}
        </aside>}
      </nav>
    </header>
  )
}

export default function Tab() {
  const [text, write] = useState("")
  const [attachment, setAttachment] = useState("")
  const [time, setTime] = useState("24 hours")
  const [sent, send] = useState(false)
  const [copied, copy] = useState(false)
  const [empty, warn] = useState(false)
  const note = useRef<HTMLTextAreaElement>(null)

  function create() {
    if (!text.trim() && !attachment) {
      note.current?.focus()
      warn(true)
      return
    }
    write("")
    setAttachment("")
    send(true)
  }

  return (
    <main className="tab-page">
      <style>{styles}</style>
      <Masthead />
      <h1 data-name="title">{sent ? "Ready to" : "One link."}<br/>{sent ? "share." : "One look."}</h1>
      <section data-name="folder" onDragOver={e => e.preventDefault()} onDrop={e => {
        e.preventDefault()
        if (!sent && e.dataTransfer.files[0]) {
          setAttachment(e.dataTransfer.files[0].name)
          warn(false)
        }
      }}>
        <div className="rim">
          <button data-name="tab" className="tab" aria-label={!sent && attachment ? "Remove file" : undefined} onClick={() => {
            if (sent) {
              send(false)
              copy(false)
              setTime("24 hours")
            } else {
              setAttachment(attachment ? "" : "guest-list.csv")
              warn(false)
            }
          }}>
            <svg className="cut" aria-hidden="true" width="214" height="50" viewBox="0 0 214 50">
              <path d="M0 50V18Q0 0 18 0H147C177 0 174 50 214 50Z"/>
            </svg>
            <svg className="glyph" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              {sent ? <path d="M4 12H20M12 4V20"/> : attachment ?
                <path d="M6 6L18 18M6 18L18 6"/> :
                <path d="M21 10L11.5 19.5A5.65 5.65 0 0 1 3.5 11.5L12 3A3.8 3.8 0 0 1 17.4 8.4L9 16.8A1.9 1.9 0 0 1 6.3 14.1L14 6.4"/>}
            </svg>
            <span>{sent ? "New secret" : attachment || "Attach file"}</span>
          </button>
          {sent ? <span className="expires">Expires in {time}</span> :
            <label>
              Expires in
              <select aria-label="Expires in" data-name="expiry" value={time} onChange={e => setTime(e.currentTarget.value)}>
                <option>15 minutes</option><option>1 hour</option><option>24 hours</option>
              </select>
              <b>{time}</b>
              <svg className="glyph" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6L8 11L13 6"/></svg>
            </label>}
        </div>
        <div className="paper">
          {sent ? <div data-name="result" className="link" aria-live="polite">
            <input aria-label="One-time link" value="https://send.invalid/s/qp2#dF9tV" onFocus={e => e.currentTarget.select()} readOnly />
            <p>Anyone with the full link can open it.</p>
          </div> : <textarea data-name="secret" ref={note} aria-label="Secret" value={text} placeholder="Write a secret…" spellCheck={false}
            onChange={e => { write(e.target.value); warn(false) }} />}
          <div className="foot">
            {!sent && <button className="paste" data-name="paste" onClick={() => {
              write(text + "The key is in locker 12.")
              warn(false)
              note.current?.focus()
            }}>
              <svg className="glyph" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5H6Q4 5 4 7V19Q4 21 6 21H18Q20 21 20 19V7Q20 5 18 5H16M9 12H15M9 16H13"/>
                <rect x="8" y="3" width="8" height="5" rx="2"/>
              </svg>
              Paste text
            </button>}
            <button data-name="primary" className="primary" onClick={() => sent ? copy(true) : create()}>
              {sent ? copied ? "Copied" : "Copy link" : "Create link"}
              <svg className="glyph" width="21" height="21" viewBox="0 0 24 24" aria-hidden="true">
                {sent ? copied ? <path d="M4 12L9 17L20 6"/> : <path d="M9 9H21V21H9ZM15 5V3H3V15H5"/> :
                  <path d="M3 12H20M13 5L20 12L13 19"/>}
              </svg>
            </button>
          </div>
        </div>
        <p className="info" role="status">
          {!empty && <svg className="glyph" width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
            <rect x="4" y="8" width="12" height="10" rx="2.5"/><path d="M6.5 8V5.5A3.5 3.5 0 0 1 13.5 5.5V8M10 12V14"/>
          </svg>}
          {empty ? "Write a secret or attach a file first." : sent ? "The link expires when it’s opened." : "Encrypted in your browser. Opens once."}
        </p>
      </section>
    </main>
  )
}

const styles = `
.tab-page {
  --field:#1b201e; --cream:#f6f5ea; --mint:#89f3c7; --muted:#a1aaa5;
  height:900px; background:#0b0e0d; color:var(--cream); color-scheme:dark;
  font:500 16px/1.45 "Inter Tight",sans-serif; letter-spacing:.002em;
}
.tab-page header,.tab-page strong,.tab-page nav,.tab-page button,.tab-page .rim,.tab-page label,.tab-page .foot,.tab-page .info {display:flex;align-items:center}
.tab-page header {justify-content:space-between;padding:32px 72px}
.tab-page strong,.tab-page h1,.tab-page .primary {font-family:"Bricolage Grotesque",sans-serif}
.tab-page strong {font-size:24px;letter-spacing:-.027em;gap:11px;font-weight:755}
.tab-page strong svg {color:var(--mint)}
.tab-page nav {gap:36px;color:#d4d7d2;position:relative;font-size:15px}
.tab-page nav button:last-of-type {border-radius:26px;padding:8px 19px;border:1px solid #444946}
.tab-page nav button:hover,.tab-page nav button[aria-expanded=true]{color:var(--mint);border-color:var(--mint)}
.tab-page button,.tab-page label,.tab-page select {cursor:pointer}
.tab-page button {transition:color .18s,background .18s,transform .18s,border-color .18s}
.tab-page button:active:not(.tab) {transform:scale(.97)}
.tab-page button:focus-visible,.tab-page label:focus-within,.tab-page input:focus-visible {outline:2px solid var(--mint);outline-offset:3px}
.tab-page aside {position:absolute;right:0;top:52px;z-index:2; width:275px; padding:20px; border-radius:20px;background:var(--field);animation:tab-rise .18s ease-out}
.tab-page h1 {text-align:center; margin:55px auto 44px; font-size:99px;line-height:.91;font-weight:735;letter-spacing:-.018em;word-spacing:.04em}
.tab-page section {width:644px;margin:auto}
.tab-page .rim {justify-content:space-between;height:50px}
.tab-page .tab {position:relative; isolation:isolate; height:50px; width:178px; padding-left:26px;
  color:#11251e; font-weight:640; gap:9px; border-radius:18px 22px 0 0}
.tab-page .tab span {white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:110px}
.tab-page .cut {position:absolute;left:0;bottom:0;z-index:-1;fill:var(--mint);
  transition:transform .28s cubic-bezier(.15,.8,.25,1),fill .2s;transform-origin:bottom}
.tab-page .tab:hover .cut {transform:scaleY(1.09);fill:#acffda}
.tab-page .tab:active .cut {transform:scaleY(.94)}
.tab-page .glyph {stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;transition:transform .22s}
.tab-page .tab:hover .glyph {transform:rotate(-9deg)}
.tab-page label,.tab-page .expires {position:relative; gap:6px; font-size:15px; color:var(--muted); margin-right:12px}
.tab-page label b {color:#dcdfd9;font-weight:550;transition:color .18s}
.tab-page label:hover b,.tab-page .paste:hover {color:var(--mint)}
.tab-page select {opacity:0;position:absolute;inset:0}
.tab-page .paper {background:var(--field); height:235px; padding:26px 21px 20px; border-radius:0 26px 26px 26px;
  display:flex;flex-direction:column;justify-content:space-between;transition:background .22s}
.tab-page .paper:focus-within {background:#202824}
.tab-page textarea,.tab-page input {font:450 21px/1.5 "Inter Tight",sans-serif;letter-spacing:-.018em; caret-color:var(--mint)}
.tab-page textarea {flex:1; resize:none;outline:none;margin:0 8px 20px}
.tab-page textarea::placeholder {color:#9ba59f}
.tab-page .paste {gap:9px;color:#d4d7d2;padding:10px 8px}
.tab-page .primary {min-width:178px;justify-content:center;background:var(--cream); color:#131814; gap:18px; font-size:18px;letter-spacing:-.012em; font-weight:665;
  height:52px; padding:0 22px 0 25px; border-radius:40px; margin-left:auto}
.tab-page .primary:hover {background:var(--mint)}
.tab-page .primary:hover .glyph {transform:translateX(3px)}
.tab-page .info {margin-top:22px;gap:8px;justify-content:center;color:var(--muted);font-size:14px;font-weight:430}
.tab-page .link {margin:8px; animation:tab-rise .25s ease-out}
.tab-page input {color:var(--mint);width:100%;font-size:25px}
.tab-page .link p {margin-top:6px;color:var(--muted)}
@keyframes tab-rise {from{opacity:0;transform:translateY(7px)}}
@media(prefers-reduced-motion:reduce){.tab-page * {animation:none!important;transition:none!important}}
`
