import { useRef, useState } from "react"
import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"

export const size = { w: 1440, h: 900 }

const address = "https://send.invalid/r/F9pY#R3vb519W"
const answers = {
  Security: "Your browser encrypts what you send. The key travels in the link, never in the request to our server.",
  Integrations: "Create links in Slack, from your terminal or from the menu bar on a Mac.",
  "How it works": "Paste text or attach a file. Create the link and send it directly. The first person to reveal the secret uses up the link."
}

function Glider() {
  return <svg aria-hidden="true" width="36" height="32" viewBox="0 0 36 32">
    <path d="M0 5 35 1 11 15Z" fill="#b4f1ef"/>
    <path d="M11 15 35 1 12 27Z" fill="#288786"/>
    <path d="M14 18 35 1 26 31Z" fill="#5ed5d2"/>
  </svg>
}

function Masthead() {
  const [detail, open] = useState("")
  return <header data-name="masthead">
    <div className="name"><Glider/>SecureSend</div>
    <nav onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) open("")
    }} onKeyDown={event => { if (event.key === "Escape") open("") }}>
      {Object.entries(answers).map(([label, answer]) => <button key={label} aria-expanded={detail === answer}
        onClick={() => open(detail === answer ? "" : answer)}>{label}</button>)}
      {detail && <p className="detail">{detail}</p>}
    </nav>
  </header>
}

function Duration({ expires, change }: { expires: string; change: (time: string) => void }) {
  return <label className="duration">
    Expires in {expires}
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" fill="none">
      <path d="m3 6 5 5 5-5"/>
    </svg>
    <select aria-label="Expires in" data-name="expiry" value={expires} onChange={event => change(event.target.value)}>
      <option>1 hour</option>
      <option>12 hours</option>
      <option>24 hours</option>
      <option>3 days</option>
    </select>
  </label>
}

function Compose() {
  const [note, edit] = useState("")
  const [attached, attach] = useState(false)
  const [expires, change] = useState("24 hours")
  const [sent, reveal] = useState(false)
  const [status, report] = useState<"idle" | "copied" | "manual">("idle")
  const [drag, target] = useState(false)
  const text = useRef<HTMLTextAreaElement>(null)
  const link = useRef<HTMLInputElement>(null)
  function create() {
    if (!note.trim() && !attached) {
      text.current?.focus()
      return
    }
    reveal(true)
    edit("")
    attach(false)
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(address)
      report("copied")
    } catch {
      link.current?.select()
      report("manual")
    }
  }
  function reset() {
    reveal(false)
    change("24 hours")
    report("idle")
  }
  return <section data-name="letter" className="letter" data-sent={sent} data-drag={drag}
    onDragOver={event => {
      event.preventDefault()
      if (!sent) target(true)
    }} onDragLeave={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node)) target(false)
    }} onDrop={event => {
      event.preventDefault()
      target(false)
      if (!sent && event.dataTransfer.files.length) attach(true)
    }}>
    <div className="face">
      {sent ? <div className="result">
        <h2>Your link is ready</h2>
        <input aria-label="One-time link" ref={link} value={address} readOnly onFocus={event => event.target.select()}/>
        <p>{status === "manual" ? "Select Copy on your device." : "Anyone with the full link can open it."}</p>
      </div> : <>
        <textarea data-name="text" aria-label="Secret" ref={text} value={note} onChange={event => edit(event.target.value)}
          onKeyDown={event => { if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) create() }}
          placeholder={drag ? "Drop your file here" : "Paste your secret here"} autoComplete="off" spellCheck={false}/>
        {attached && <button className="file" data-name="remove" aria-label="Remove key.txt" onClick={() => attach(false)}>
          key.txt <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 3l8 8m0-8-8 8"/>
          </svg>
        </button>}
      </>}
    </div>
    <div className="fold" aria-hidden="true"/>
    <div className="bar">
      {sent ? <>
        <button data-name="reset" onClick={reset}>New link</button>
        <span className="valid">Expires in {expires}</span>
        <button className="primary" data-name="copy" onClick={copy}>
          {status === "copied" ? "Copied" : "Copy link"}
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" width="18" height="18" strokeWidth="1.6">
            {status === "copied" ? <path d="m3 10 5 5 9-10"/> : <><rect x="7" y="6" width="10" height="12" rx="1"/><path d="M13 4V2H3v12h2"/></>}
          </svg>
        </button>
      </> : <>
        <button data-name="attach" onClick={() => attach(!attached)}>
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="m6 11 7-7a3 3 0 0 1 4.25 4.25L9 16.5a4.6 4.6 0 1 1-6.5-6.5l8-8M8 9l-2.8 2.8a1.65 1.65 0 0 0 2.3 2.3L15 6.6"/>
          </svg>
          {attached ? "Remove file" : "Attach file"}
        </button>
        <Duration expires={expires} change={change}/>
        <button className="primary" data-name="create" onClick={create}>Create link
          <svg aria-hidden="true" viewBox="0 0 20 20" width="19" height="19" stroke="currentColor" strokeWidth="1.6" fill="none">
            <path d="M17 4v8H3m5-5-5 5 5 5"/>
          </svg>
        </button>
      </>}
    </div>
  </section>
}

export default function Crease() {
  return <main className="crease">
    <Masthead/>
    <div data-name="intro" className="intro">
      <h1>A link that opens <em>once.</em></h1>
      <p>Share a password, a private note or a file. No account needed.</p>
    </div>
    <Compose/>
    <p data-name="privacy" className="privacy">
      <svg aria-hidden="true" width="15" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="2.5" y="7" width="11" height="9" rx="1.5"/><path d="M5 7V4.5a3 3 0 0 1 6 0V7M8 10v3"/>
      </svg>
      Encrypted in your browser
    </p>
    <style>{`
      .crease {
        --dark:#0b1115; --plane:#141e23; --rim:#324148; --muted:#a9b5b9; --ink:#f2f6f7; --teal:#70dad4;
        background:var(--dark); color:var(--ink);height:900px;
        font:400 15px/1.5 "Geist Variable",sans-serif; letter-spacing:-.3px
      }
      .crease h1,.crease h2,.crease p { margin:0 }
      .crease button,.crease input,.crease textarea,.crease select { color:inherit; font:inherit; letter-spacing:inherit; border:none; background:none; padding:0 }
      .crease button,.crease .duration { display:inline-flex; align-items:center; gap:9px; cursor:pointer; transition:color .17s,background .17s }
      .crease button:hover,.crease .duration:hover,.crease button[aria-expanded=true] { color:var(--teal) }
      .crease :focus-visible,.crease .duration:focus-within { outline:2px solid var(--teal);outline-offset:4px }
      .crease header { height:92px;max-width:1220px;margin:auto;border-bottom:1px solid #253036;display:flex;align-items:center;justify-content:space-between }
      .crease .name { display:flex;align-items:center;gap:12px; font-size:22px;font-weight:555;letter-spacing:-1px }
      .crease nav { display:flex; align-items:center;gap:35px;color:#c0c9cd;position:relative;font-size:14px }
      .crease nav button { height:36px }
      .crease nav button:last-of-type { border:1px solid var(--rim);border-radius:4px;padding:0 15px;color:var(--ink) }
      .crease nav button:last-of-type:hover { background:var(--plane) }
      .crease .detail { position:absolute;z-index:1;right:0;top:48px; background:var(--plane); width:306px; border:1px solid var(--rim);padding:19px;border-radius:4px }
      .crease .intro { text-align:center; margin:126px auto 50px }
      .crease h1 { font-size:80px; font-weight:420;letter-spacing:-4.8px;line-height:1.13 }
      .crease em { display:inline-block;transform:skewX(-14deg);font-style:normal;color:var(--teal) }
      .crease .intro p { color:var(--muted);font-size:18px;letter-spacing:-.43px;margin-top:20px }
      .crease .letter { position:relative; margin:auto; width:720px;overflow:hidden;border:1px solid var(--rim); border-radius:6px; background:#10191e; transition:border-color .2s }
      .crease .letter:focus-within,.crease .letter[data-drag=true] { border-color:#579a9e }
      .crease .face { height:208px; padding:25px 26px;background:var(--plane) }
      .crease textarea,.crease input { outline:none;display:block;width:100%;caret-color:var(--teal); resize:none }
      .crease textarea { height:112px;font-size:18px }
      .crease textarea::placeholder { color:#92a1a7 }
      .crease .letter[data-drag=true] textarea::placeholder { color:var(--teal) }
      .crease .file { height:27px;background:#224347;color:#e0ffff;padding:0 9px;border-radius:2px; font:400 13px "Geist Mono Variable",monospace }
      .crease .fold { position:absolute; bottom:84px;left:0;right:0;height:39px;background:#224046;clip-path:polygon(0 100%,100% 0,100% 100%); pointer-events:none;transition:height .3s ease }
      .crease .letter:focus-within .fold { height:28px }
      .crease .letter[data-sent=false] .fold::before { content:"";display:block;width:100%;height:100%;background:#376266;clip-path:polygon(0 100%,100% 0,100% 1px,0 calc(100% + 1px)) }
      .crease .letter[data-sent=true] .fold { animation:turn-over .6s cubic-bezier(.36,.01,.28,1) both }
      .crease .bar { position:relative;height:84px;display:flex;align-items:center;padding:0 18px 0 26px;gap:24px;color:#d4dddf }
      .crease .bar button:not(.primary),.crease .duration { height:38px }
      .crease .duration, .crease .valid { position:relative;padding-left:24px }
      .crease .duration::before,.crease .valid::before { content:""; position:absolute;left:0;top:50%;height:18px;width:1px;background:var(--rim);transform:translateY(-50%) }
      .crease select { position:absolute;inset:0; opacity:0; cursor:pointer; color-scheme:dark; width:100% }
      .crease .primary { margin-left:auto;justify-content:space-between;background:#a0ece6; color:#082428;font-weight:550; padding:0 19px;height:48px; width:155px;border-radius:3px;letter-spacing:-.2px }
      .crease .primary:hover { color:var(--dark); background:#c9f9f4 }
      .crease .primary svg { transition:transform .23s }
      .crease .primary:hover svg { transform:translate(-1px,2px) }
      .crease .result { animation:unfold .55s ease-out both }
      .crease h2 { font-size:23px; font-weight:450; letter-spacing:-.75px }
      .crease input { font:400 19px/1.5 "Geist Mono Variable",monospace;color:var(--teal);margin:19px 0 13px }
      .crease .result p,.crease .valid { color:var(--muted) }
      .crease .privacy { display:flex;align-items:center;justify-content:center;gap:8px;margin-top:24px;color:#94a3ab;font-size:14px }
      @keyframes turn-over {
        from { height:39px;clip-path:polygon(0 100%,100% 0,100% 100%,0 100%) }
        43% { height:208px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%) }
        to { height:39px;clip-path:polygon(0 0,100% 100%,100% 100%,0 100%) }
      }
      @keyframes unfold {
        0%,48% { opacity:0;transform:translateY(12px) }
        to { opacity:1;transform:translateY(0) }
      }
      @media (prefers-reduced-motion:reduce) { .crease * { transition:none!important;animation:none!important } }
    `}</style>
  </main>
}
