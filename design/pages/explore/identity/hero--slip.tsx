import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useState, useRef } from "react"

export const size = { w: 1440, h: 900 }

const guide = [
  { title:"How it works", text:"Paste text or add files, then create a link. Send it directly to the person who needs it. A chat preview won’t use it up. The first reveal will." },
  { title:"Security", text:"Your browser encrypts the secret before it leaves this device. The key stays in the link, after the #. Anyone with the full link can open it." },
  { title:"Self-host", text:"Run SecureSend under your own name and domain with Docker and Postgres. Your server holds the encrypted copy until the first reveal or expiry." },
]

const style = `
.slip {
  --bright:#80f0d4;
  --quiet:#93a5a4;
  --ink:#f2fbf9;
  --ease:cubic-bezier(.2,.8,.24,1);
  --mono:"Geist Mono Variable",monospace;
  color:var(--ink);
  height:900px;
  position:relative;
  font:430 16px/1.5 "Geist Variable",sans-serif;
  letter-spacing:-.02em;
  background:radial-gradient(ellipse 730px 500px at 50% 25%,#122924 0%,#0b1717 42%,#080d0e 83%,#080c0e 100%);
  display:flex;
  align-items:center;
  justify-content:center;
  color-scheme:dark;
}
.slip * { box-sizing:border-box }
.slip button,.slip textarea,.slip input {
  color:inherit; border:0; background:none; padding:0;
  font:inherit; letter-spacing:inherit; min-width:0;
}
.slip button {
  display:inline-flex; align-items:center; justify-content:center; cursor:pointer;
  gap:9px; transition:background .22s, color .22s, transform .25s var(--ease);
}
.slip button:focus-visible { outline:2px solid var(--bright); outline-offset:3px }
.slip button:active { transform:scale(.97) }
.slip svg { flex:none }
.slip .desk {
  display:flex; flex-direction:column; align-items:center;
  width:808px; margin-bottom:84px;
}
.slip header {
  display:flex; align-items:center; gap:11px; margin-bottom:45px;
  font-size:27px; font-weight:550; letter-spacing:-.052em;
}
.slip .note {
  position:relative; width:100%; height:344px; border-radius:26px;
  clip-path:polygon(0 0,calc(100% - 65px) 0,100% 65px,100% 100%,0 100%);
  background:linear-gradient(123deg,#3b5350,#2c3e3b 42%,#2c393a 64%,#3b4e49);
  transition:height .45s var(--ease);
}
.slip .note.done { height:266px }
.slip .note::before {
  content:""; position:absolute; inset:1px; border-radius:25px;
  background:linear-gradient(159deg,#1b2b2b,#162323 54%,#142021);
}
.slip .note::after {
  content:""; position:absolute; inset:0; border-radius:inherit; pointer-events:none;
  border:1px solid #6beaca; opacity:0;
  transition:opacity .28s;
}
.slip .note:has(textarea:focus)::after { opacity:.62 }
.slip .note.drop::after { opacity:1 }
.slip .fold {
  pointer-events:none; position:absolute; top:0; right:0; width:66px; height:66px;
  background:linear-gradient(135deg,#62c6b1 5%,#a5f9e3 52%,#66d4bc 72%,#439683 100%);
  border-radius:0 0 0 19px; transition:filter .25s, border-radius .35s var(--ease);
}
.slip .note.done .fold { border-radius:0 0 0 40px }
.slip .note:has(textarea:focus) .fold { filter:brightness(1.12) }
.slip .face {
  position:relative; height:100%; padding:35px 28px 26px;
  display:flex; flex-direction:column;
}
.slip .write { margin:0 43px 0 9px; flex:1; position:relative; min-height:0 }
.slip textarea {
  position:absolute; inset:0; width:100%; height:100%; resize:none;
  outline:0; caret-color:var(--bright);
  font:440 21px/1.5 var(--mono); letter-spacing:-.02em;
}
.slip textarea:placeholder-shown { font:415 46px/1.19 "Geist Variable",sans-serif }
.slip .hint {
  pointer-events:none; color:var(--quiet); font-size:19px;
  position:absolute; top:0; left:0; transition:opacity .2s,transform .28s var(--ease);
}
.slip .hint strong {
  display:block; font-size:46px; font-weight:430; line-height:1.19;
  letter-spacing:-.053em; margin:0 0 7px -2px; color:#d5e4e0;
}
.slip textarea:focus + .hint { transform:translateX(9px); opacity:.52 }
.slip textarea:not(:placeholder-shown) + .hint { opacity:0; transform:translateY(-8px) }
.slip .files { display:flex; overflow:auto; gap:8px; padding:5px 8px; flex:none }
.slip .files button {
  flex:none; max-width:295px; padding:8px 13px; font:450 14px/1.3 var(--mono);
  background:#273b38; color:#c8e3db; border-radius:11px;
}
.slip .files button:hover { background:#31504a }
.slip .files span { white-space:nowrap; text-overflow:ellipsis; overflow:hidden }
.slip .toolbar { display:flex; align-items:center; margin-top:17px }
.slip .option { border-radius:12px; height:44px; padding:0 12px; color:#c5d5d3; font-weight:480 }
.slip .option:hover,.slip .option[aria-expanded=true] { color:var(--ink); background:#263938 }
.slip .option svg { color:#aac0bb }
.slip .divider { height:18px; width:1px; background:#3a4b4a; margin:0 10px }
.slip .expiry { position:relative }
.slip .menu {
  position:absolute; bottom:calc(100% + 6px); left:0;
  padding:6px; background:#0b1415; border-radius:17px; width:188px; border:1px solid #354949;
}
.slip .menu button { height:41px; padding:0 12px; border-radius:11px; width:100%; justify-content:space-between }
.slip .menu button:hover { background:#1f3030 }
.slip .menu button svg { color:var(--bright) }
.slip .primary {
  background:var(--bright); color:#062822; border-radius:30px;
  min-width:169px; height:55px; margin-left:auto; padding:0 24px;
  font-weight:565; font-size:18px; letter-spacing:-.029em; gap:14px;
}
.slip .primary:hover { background:#abf9e5 }
.slip .primary svg { transition:transform .28s var(--ease) }
.slip .primary:hover .arrow { transform:translateX(3px) }
.slip .assurance { margin:23px 0 0; color:var(--quiet); font-size:16px; height:24px }
.slip .assurance.error { color:#ffd0ad }
.slip nav {
  position:absolute; bottom:43px; display:flex; align-items:center; justify-content:center;
  gap:35px; color:var(--quiet); font-weight:440; font-size:15px;
}
.slip nav button { height:40px }
.slip nav button:hover,.slip nav button[aria-expanded=true] { color:var(--bright) }
.slip .info,.slip .link { padding:0 43px 0 10px; flex:1 }
.slip h2 { font-size:35px; font-weight:470; line-height:1.2; letter-spacing:-.05em; margin:0 0 13px }
.slip .link input {
  width:100%; font:445 22px/1.5 var(--mono); letter-spacing:-.03em;
  margin-top:7px; color:var(--bright); outline:0;
}
.slip .info p { font-size:21px; line-height:1.5; max-width:615px; margin:0; color:#c2d5d3 }
.slip .enter { animation:slip-up .38s var(--ease) backwards }
@keyframes slip-up { from { opacity:0; transform:translateY(12px) } }
@media(prefers-reduced-motion:reduce) { .slip *,.slip *::after { animation:none!important; transition:none!important } }
`

function Tick() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="m3 10 5 5 9-10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
}

export default function Slip() {
  const [text,setText] = useState("")
  const [files,setFiles] = useState<string[]>([])
  const [expiry,setExpiry] = useState("24 hours")
  const [showTimes,setShowTimes] = useState(false)
  const [drag,setDrag] = useState(false)
  const [phase,setPhase] = useState<"empty" | "ready" | "copied" | "new">("empty")
  const [error,setError] = useState("")
  const [info,setInfo] = useState<(typeof guide)[number]>()
  const editor = useRef<HTMLTextAreaElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const sample = useRef<HTMLInputElement>(null)
  const ready = phase==="ready" || phase==="copied"

  function add(items:FileList | null) {
    if(!items?.length || ready || info) return
    setFiles([...files,...Array.from(items,file=>file.name)])
    setError("")
  }
  function create() {
    if(!text.trim() && !files.length) {
      setError("Paste a secret or add a file first.")
      editor.current?.focus()
      return
    }
    setShowTimes(false)
    setError("")
    setText("")
    setFiles([])
    setPhase("ready")
  }
  async function copy() {
    if(!sample.current) return
    try {
      await navigator.clipboard.writeText(sample.current.value)
      setPhase("copied")
      setError("")
    } catch {
      sample.current?.select()
      setError("Copy the selected link with your keyboard.")
    }
  }
  function reset() {
    setPhase("new")
    setError("")
    setExpiry("24 hours")
  }
  function toggle(section:typeof info) {
    setShowTimes(false)
    if(phase==="empty") setPhase("new")
    setInfo(section===info ? undefined : section)
  }

  return <main className="slip" onKeyDown={event=>{
    if(event.key==="Escape"){setInfo(undefined);setShowTimes(false)}
  }}>
    <style>{style}</style>
    <div className="desk" data-name="desk">
      <header data-name="brand">
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path d="M2 9Q.5 4 6 3L19 1Q22 .5 24 3L29 21 9 31Z" fill="#409983"/>
          <path d="M8 11Q8 6 13 6H23L33 16V28Q33 33 28 33H13Q8 33 8 28Z" fill="#83f2d5" stroke="#102422" strokeWidth="2"/>
          <path d="M22 6v6q0 5 5 5h6" fill="#298a79"/>
        </svg>
        SecureSend
      </header>
      <section data-name="note" className={info ? "note" : ready ? "note done" : drag ? "note drop" : "note"}
        onDragOver={event=>{event.preventDefault();if(!info && !ready) setDrag(true)}}
        onDragLeave={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node | null)) setDrag(false)}}
        onDrop={event=>{event.preventDefault();setDrag(false);add(event.dataTransfer.files)}}>
        {info ? <div className="face enter" key={info.title}>
          <div className="info"><h2>{info.title}</h2><p>{info.text}</p></div>
          <div className="toolbar">
            <button className="option" data-name="back" onClick={()=>toggle(undefined)}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M18 10H2m7-7-7 7 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {ready ? "Back to your link" : "Back to your secret"}
            </button>
          </div>
        </div> : ready ? <div className="face enter" data-name="result">
          <div className="link">
            <h2>Opens once. Expires in {expiry}.</h2>
            <input aria-label="Your link" ref={sample} readOnly value="https://send.invalid/s/K93j8p#sD48kQv7" onClick={event=>event.currentTarget.select()}/>
          </div>
          <div className="toolbar">
            <button className="option" data-name="reset" onClick={reset}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M2 10h16M10 2v16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>
              New secret
            </button>
            <button className="primary" data-name="copy" onClick={copy}>
              <span className="enter" key={phase}>{phase==="copied" ? "Copied" : "Copy link"}</span>
              {phase==="copied" ? <Tick/> : <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <rect x="7" y="7" width="11" height="11" rx="3"/><path d="M3 13a3 3 0 0 1-1-2V5a3 3 0 0 1 3-3h6a3 3 0 0 1 2.5 1.4"/>
              </svg>}
            </button>
          </div>
        </div> : <div data-name="compose" className={phase==="new" ? "face enter" : "face"}>
          <div className="write">
            <textarea data-name="text" ref={editor} spellCheck={false} aria-label="Paste a secret"
              placeholder=" " value={text} onChange={event=>{setText(event.target.value);setError("")}}
              onKeyDown={event=>{if(event.key==="Enter" && (event.ctrlKey || event.metaKey)) create()}}/>
            <div className="hint" aria-hidden="true">
              <strong>{drag ? "Drop your files" : "Paste a secret"}</strong>
              {!drag && "or drop files here"}
            </div>
          </div>
          {files.length>0 && <div className="files">
            {files.map((file,i)=><button key={i} className="enter" aria-label={`Remove ${file}`} onClick={()=>setFiles(files.filter((_,index)=>index!==i))}>
              <span>{file}</span> ×
            </button>)}
          </div>}
          <div className="toolbar">
            <input ref={picker} type="file" multiple hidden onChange={event=>{add(event.target.files); event.target.value=""}}/>
            <button data-name="attach" className="option" onClick={()=>picker.current?.click()}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M17 9.5 9.6 17A5.2 5.2 0 0 1 2.2 9.6L10 1.9a3.6 3.6 0 0 1 5.1 5.2L7.6 14.5a1.95 1.95 0 0 1-2.8-2.7l7-7" transform="translate(1 0)" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
              Add files
            </button>
            <span className="divider"/>
            <div className="expiry" onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget)) setShowTimes(false)}}>
              <button data-name="expiry" className="option" aria-expanded={showTimes} onClick={()=>setShowTimes(!showTimes)}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="10" cy="10" r="8"/><path d="M10 5.5V10l3 2" strokeLinecap="round"/>
                </svg>
                <span key={expiry} className={expiry==="24 hours" ? "" : "enter"}>Expires in {expiry}</span>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="m3 5 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              {showTimes && <div className="menu enter">
                {["1 hour","24 hours","72 hours"].map(time=><button key={time} onClick={()=>{setExpiry(time);setShowTimes(false)}}>
                  {time}{time===expiry && <Tick/>}
                </button>)}
              </div>}
            </div>
            <button data-name="create" className="primary" onClick={create}>
              Create link
              <svg className="arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M2 10h16m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>}
        <div className="fold"/>
      </section>
      <p className={error ? "assurance error" : "assurance"} role="status">
        {!info && (error || (ready ? "Anyone with the full link can open it." : "Encrypted in your browser. Opens once."))}
      </p>
    </div>
    <nav data-name="guide">
      {guide.map(section=><button key={section.title} onClick={()=>toggle(section)} aria-expanded={info===section}>{section.title}</button>)}
    </nav>
  </main>
}
