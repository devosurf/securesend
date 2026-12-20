import { useRef, useState } from "react"
import "kit/explore/identity/quiet/fonts.css"

export const size = { w: 1440, h: 900 }

const link = "https://send.invalid/s/K5tP7#Q7eWp4vC"

function Wordmark() {
  return <div className="brand">
    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 38 38" fill="currentColor">
      <path d="M3 17.5A14.5 14.5 0 0 1 17.5 3H35v1a9 9 0 0 1-9 9H15a3 3 0 0 0-3 3v1.5Z"/>
      <path d="M35 20.5A14.5 14.5 0 0 1 20.5 35H3v-1a9 9 0 0 1 9-9h11a3 3 0 0 0 3-3v-1.5Z"/>
      <rect x="7" y="16" width="24" height="6" rx="3"/>
    </svg>
    SecureSend
  </div>
}

function Navigation() {
  const [active, show] = useState("")
  return <nav aria-label="About SecureSend" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) show("")
  }} onKeyDown={event => { if (event.key === "Escape") show("") }}>
    <button aria-expanded={active === "how"} onClick={() => show(active === "how" ? "" : "how")}>How it works</button>
    <button aria-expanded={active === "security"} onClick={() => show(active === "security" ? "" : "security")}>Security</button>
    <button aria-expanded={active === "host"} onClick={() => show(active === "host" ? "" : "host")}>Self-host</button>
    {active && <div className="answer">
      {active === "how" && "Paste your secret and create a link. Send the full link to one person. Opening a preview won’t use it up."}
      {active === "security" && "Your browser encrypts the secret before it leaves this device. The key stays in the link, so anyone with the full link can open it."}
      {active === "host" && "Run SecureSend on your own domain with Docker and Postgres. You can use your own branding, too."}
    </div>}
  </nav>
}

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16m-7-7 7 7-7 7"/>
  </svg>
}

function Expiry({ value, change }: { value: string; change: (time: string) => void }) {
  const [open, toggle] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    toggle(false)
    trigger.current?.focus()
  }
  return <div className="expiry" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) toggle(false)
  }} onKeyDown={event => { if (event.key === "Escape") close() }}>
    <button ref={trigger} aria-expanded={open} data-name="expiry" onClick={() => toggle(!open)}>
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="10" cy="10" r="8"/><path d="M10 5v5l3 2"/>
      </svg>
      Expires in {value}
      <svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"><path d="m4 6 4 4 4-4"/></svg>
    </button>
    {open && <div className="choices">
      {["1 hour", "24 hours", "3 days"].map(time =>
        <button key={time} aria-pressed={value === time} onClick={() => { change(time); close() }}>{time}</button>
      )}
    </div>}
  </div>
}

function Slot() {
  const field = useRef<HTMLTextAreaElement>(null)
  const output = useRef<HTMLInputElement>(null)
  const [draft, write] = useState("")
  const [file, attach] = useState(false)
  const [time, change] = useState("24 hours")
  const [feeding, feed] = useState(false)
  const [ready, send] = useState(false)
  const [copied, confirm] = useState(false)
  const [manual, select] = useState(false)
  function create() {
    if (!(draft.trim() || file)) {
      field.current?.focus()
      return
    }
    if (feeding) return
    feed(true)
    setTimeout(() => {
      write("")
      attach(false)
      feed(false)
      send(true)
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 210)
  }
  function reset() {
    send(false)
    confirm(false)
    select(false)
    change("24 hours")
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      confirm(true)
      select(false)
    } catch {
      output.current?.select()
      select(true)
    }
  }
  return <section className="slot" data-name="slot" data-feeding={feeding}>
    <div className="mouth" aria-hidden="true"/>
    <div className="guide" onDragOver={event => event.preventDefault()} onDrop={event => {
      event.preventDefault()
      if (!ready && !feeding && event.dataTransfer.files.length) attach(true)
    }}>
      {ready ? <div className="paper receipt">
        <strong>Here’s your link.</strong>
        <input aria-label="Your link" ref={output} readOnly value={link} onFocus={event => event.target.select()}/>
        <p>{manual ? "Use your device’s copy command." : `Anyone with the full link can open it. Expires in ${time}.`}</p>
      </div> : <div className="paper" inert={feeding}>
        <textarea data-name="text" aria-label="Secret" ref={field} placeholder="Paste your secret here..." spellCheck={false} autoComplete="off"
          value={draft} onChange={event => write(event.target.value)} onKeyDown={event => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) create()
          }}/>
        <div className="extras">
          <button data-name="attach" aria-pressed={file} onClick={() => attach(!file)}>
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M2.5 8h11M8 2.5v11"/></svg>
            {file ? "brief.txt" : "Add a file"}
          </button>
          {!draft && !file && <button className="sample" data-name="sample" onClick={() => {
            write("Guest Wi-Fi: garden-lantern-42")
            field.current?.focus()
          }}>Try a sample</button>}
        </div>
      </div>}
    </div>
    <div className="actions">
      {ready ? <>
        <button data-name="reset" onClick={reset}>Send another</button>
        <button className="go" data-name="copy" onClick={copy}>{copied ? "Copied" : "Copy link"}
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            {copied ? <path d="m4 10 4 4 8-8"/> : <><rect x="7" y="7" width="10" height="11" rx="2"/><path d="M13 4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2"/></>}
          </svg>
        </button>
      </> : <>
        <Expiry value={time} change={change}/>
        <button className="go" data-name="create" onClick={create}>Create link<Arrow/></button>
      </>}
    </div>
  </section>
}

export default function Matte() {
  return <main className="matte">
    <header data-name="navigation"><Wordmark/><Navigation/></header>
    <div className="intro" data-name="intro">
      <h1>One link.<br/><em>One look.</em></h1>
      <p>Send a secret with a link that opens once.</p>
    </div>
    <Slot/>
    <style>{`
      .matte {
        --ink:#f4f4ee; --mint:#75e3c4; --ground:#111312; --paper:#222524; --edge:#3b403e; --dim:#adb5b1;
        background:var(--ground);color:var(--ink);height:900px; font:500 15px/1.4 "Inter Tight",sans-serif;
      }
      .matte button { display:flex; align-items:center; justify-content:center; gap:9px; cursor:pointer; padding:0; color:inherit; font:inherit; background:none; border:none; transition:background .16s, color .16s, transform .16s }
      .matte :focus-visible { outline:2px solid var(--mint);outline-offset:3px }
      .matte header,.matte .extras,.matte .actions { display:flex; align-items:center; justify-content:space-between }
      .matte header { padding:31px 62px }
      .matte .brand { display:flex;align-items:center; gap:10px;font:720 25px/1 "Bricolage Grotesque",sans-serif; letter-spacing:-.7px }
      .matte .brand svg { color:var(--mint) }
      .matte nav { position:relative;display:flex;align-items:center;gap:34px;color:#cfd4ce; z-index:2 }
      .matte nav button { height:38px;letter-spacing:-.25px }
      .matte .answer, .matte .choices { position:absolute; border:1px solid var(--edge); border-radius:17px; background:var(--paper) }
      .matte .answer { right:0;top:50px;width:312px;padding:20px; font-weight:400;line-height:1.55 }
      .matte .intro { text-align:center; margin:43px 0 46px }
      .matte h1 { font:690 104px/.94 "Bricolage Grotesque",sans-serif;letter-spacing:-1.9px;margin:0 }
      .matte em { font-style:normal;color:var(--mint) }
      .matte p { margin:22px 0 0; font-size:18px; font-weight:400; letter-spacing:.05px; color:var(--dim) }
      .matte .slot { position:relative; width:634px; margin:auto }
      .matte .mouth { position:absolute; top:209px;left:-21px;right:-21px;height:20px;border-radius:20px;background:#050706; border:1px solid #303432;border-top-color:#232624 }
      .matte .guide { position:relative; overflow:hidden; padding:0 10px; height:220px }
      .matte .paper { background:var(--paper);border:1px solid var(--edge); border-top-color:#484e4a; border-radius:26px 26px 0 0; padding:24px 24px 30px;height:247px;transition:transform .35s cubic-bezier(.25,.8,.25,1), border-color .2s }
      .matte .paper:focus-within { border-color:#619687; transform:translateY(3px) }
      .matte textarea,.matte input { font:400 19px/1.5 "Inter Tight",sans-serif; padding:0; display:block; border:none; background:none; width:100%; outline:none; resize:none; color:var(--ink); caret-color:var(--mint) }
      .matte textarea { height:125px }
      .matte textarea::placeholder { color:#949c98 }
      .matte .extras { margin:8px 0 0 -3px; color:#d5dbd7; }
      .matte .extras button:first-child { padding:0 15px;height:36px;border-radius:24px;background:#303532;font-size:14px;gap:7px }
      .matte .extras button:first-child:hover { background:#39433e }
      .matte .extras button[aria-pressed=true] svg { transform:rotate(45deg) }
      .matte .sample { color:var(--dim);font-size:14px; padding:8px 2px }
      .matte .actions { margin:33px 10px 0;color:#d5dbd7 }
      .matte .actions button { padding:0 11px; height:44px }
      .matte .actions .go { color:#0a2720;background:var(--mint); font-weight:640;font-size:17px;letter-spacing:-.35px;padding:0 24px 0 27px;gap:19px;height:54px;border-radius:32px;min-width:168px }
      .matte .actions .go:hover { background:#96f0d7 }
      .matte .go svg { transition:transform .2s }
      .matte .go:hover svg { transform:translateX(3px) }
      .matte .actions .go:active { transform:translateY(2px) }
      .matte .expiry { position:relative }
      .matte .choices { bottom:52px;left:0;padding:6px;min-width:155px }
      .matte .choices button { width:100%;height:39px;justify-content:start;padding-left:15px; border-radius:11px }
      .matte .choices button:hover { background:var(--edge) }
      .matte button:hover, .matte [aria-expanded=true], .matte [aria-pressed=true] { color:var(--mint) }
      .matte .slot[data-feeding=true] .paper { transform:translateY(100%);transition:transform .21s cubic-bezier(.58,.04,.89,.45) }
      .matte .receipt { padding:31px; animation:return-slip .43s cubic-bezier(.2,.82,.16,1) }
      .matte .receipt strong { font:650 30px/1.3 "Bricolage Grotesque",sans-serif;letter-spacing:-1px }
      .matte .receipt input { font:500 18px/1.5 "JetBrains Mono",monospace; color:var(--mint);margin-top:23px }
      .matte .receipt p { font-size:16px }
      @keyframes return-slip { from { transform:translateY(100%) } to { transform:translateY(0) } }
      @media (prefers-reduced-motion:reduce) { .matte * { transition:none!important; animation:none!important; } }
    `}</style>
  </main>
}
