import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useRef, useState } from "react"

export const size = { w: 1440, h: 900 }

const topics = [
  { title: "Integrations", body: "Create a link in Slack, from your terminal with the SecureSend CLI, or from the menu bar on your Mac." },
  { title: "Security", body: "Your browser encrypts the secret before it leaves this device. The key stays in the part of the link after the #. Anyone with the full link can open it." },
  { title: "Self-host", body: "Run SecureSend on your own domain with Docker and Postgres. Your server stores the encrypted data. The key still travels in the link." },
  { title: "Who can read it?", body: "Anyone with the full link can open it. Send it directly to the person you trust. Once they reveal it, nobody else can use that link." },
  { title: "Do previews count?", body: "No. A preview in chat or email leaves the secret untouched. The link only counts as used when someone chooses to reveal it." },
  { title: "What gets deleted?", body: "After the first reveal or when time runs out, the server deletes its encrypted copy. Anything the reader saved is theirs to keep." },
]

const style = `
.press {
  --ink: #101210;
  --paper: #f3f4ed;
  --mint: #47e5bf;
  --line: #424440;
  --ease: cubic-bezier(.2,.72,.26,1);
  background: var(--ink);
  color: var(--paper);
  font: 475 16px/1.35 "Geist Variable", sans-serif;
  letter-spacing: -.025em;
  padding: 0 68px;
  height: 900px;
  display: grid;
  grid-template-rows: 108px 1fr 116px;
}
.press * { box-sizing: border-box }
.press button,.press input,.press textarea {
  background: transparent; padding: 0; color: inherit; border: 0;
  font: inherit; letter-spacing: inherit; min-width: 0;
}
.press button {
  display:flex; align-items:center; gap:9px; cursor:pointer;
  transition: color .18s, transform .2s var(--ease), background .2s;
}
.press button:active { transform: translateY(2px) }
.press button:focus-visible { outline: 2px solid currentColor; outline-offset: 4px }
.press svg { flex: none }
.press header,.press nav,.press footer,.press .toolbar,.press .brand,.press .stage {
  display:flex; align-items:center; justify-content:space-between;
}
.press header { border-bottom: 1px solid var(--line) }
.press .brand { gap:12px; font-size:29px; font-weight:650; letter-spacing:-.061em }
.press .brand svg { color:var(--mint) }
.press nav { gap:42px }
.press nav button:hover,.press footer button:hover,.press button[aria-expanded=true] { color:var(--mint) }
.press .headline { margin-bottom: 9px }
.press h1 {
  margin: 0 0 38px -8px; font-size: 149px; line-height: .927;
  letter-spacing: -.057em; word-spacing: .025em; font-weight: 575;
}
.press h1 span { margin-left:.03em }
.press h1 span:last-child { color:var(--mint) }
.press p { margin: 0 }
.press .headline p { font-size:23px; letter-spacing:-.034em; line-height:1.35; color:#c1c3bd; font-weight:420 }
.press .tool {
  position:relative; height:398px; width:506px;
  background:var(--mint); color:var(--ink); border-radius:4px;
  transition:background .28s var(--ease);
}
.press .tool.drag { background:#afffe9 }
.press .page { padding:28px; display:flex; flex-direction:column; height:100% }
.press .editor { position:relative; flex:1; min-height:0; display:flex; flex-direction:column }
.press textarea { resize:none; width:100%; flex:1; min-height:0; outline:0; font: 475 20px/1.45 "Geist Mono Variable",monospace }
.press textarea:placeholder-shown { font:520 31px/1.16 "Geist Variable",sans-serif; letter-spacing:-.046em }
.press textarea::placeholder { color:#13382e; opacity:1 }
.press textarea:focus::placeholder { opacity:.62 }
.press .tool:has(textarea:focus) { background:#63f1cd }
.press .toolbar { height:76px; position:relative; font-size:16px; font-weight:545 }
.press .toolbar button { height:44px }
.press .toolbar button:hover,.press .again:hover { text-decoration:underline; text-underline-offset:4px }
.press .expiry { position:relative }
.press .choices {
  position:absolute; bottom:100%; right:0; background:var(--ink); padding:7px;
  color:var(--paper); width:180px; border-radius:3px;
}
.press .choices button { width:100%; justify-content:space-between; padding:0 12px }
.press .choices button:hover { color:var(--mint); text-decoration:none }
.press .submit {
  background:var(--ink); color:var(--paper); height:72px; justify-content:space-between;
  padding:0 22px; font-size:23px; letter-spacing:-.035em; font-weight:515; border-radius:2px;
}
.press .submit:hover { background:#203029; color:var(--mint) }
.press .submit svg { transition:transform .28s var(--ease) }
.press .submit:hover svg { transform:translateX(5px) }
.press .submit:focus-visible { outline-color:var(--ink) }
.press .files { display:flex; gap:6px; overflow:auto; flex:none }
.press .files button {
  flex:none; max-width:245px; padding:7px 10px; border:1px solid #166750; border-radius:2px;
  font:500 14px/1.35 "Geist Mono Variable",monospace;
}
.press .files button span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
.press .files button:hover { background:#ffffff40 }
.press .notice { font-size:16px; font-weight:550; padding-top:6px }
.press .result h2,.press .detail h2 { margin:0; font-size:38px; line-height:1.1; font-weight:560; letter-spacing:-.05em }
.press .result input {
  width:100%; padding:16px 0; border-bottom:1px solid currentColor;
  font:500 17px/1.45 "Geist Mono Variable",monospace; margin:15px 0; outline:0;
}
.press .result p { font-size:19px; line-height:1.4; font-weight:450 }
.press .result .again { margin:auto 0 19px; font-weight:560 }
.press .detail {
  background:#242622; color:var(--paper); padding:32px;
  position:absolute; inset:0; border-radius:4px; display:flex; flex-direction:column;
}
.press .detail p { margin-top:28px; font-size:23px; line-height:1.37; font-weight:425; letter-spacing:-.028em }
.press .detail button { margin-top:auto; color:var(--mint); font-size:19px }
.press footer { border-top:1px solid var(--line); gap:62px }
.press footer button { flex:1; justify-content:space-between; font-size:19px; letter-spacing:-.035em; height:72px }
.press footer svg { transition:transform .28s var(--ease); color:var(--mint) }
.press footer [aria-expanded=true] svg { transform: rotate(45deg) }
.press .enter { animation:press-in .32s var(--ease) both }
@keyframes press-in { from { opacity:0; transform:translateY(9px) } }
@media(prefers-reduced-motion: reduce) { .press * { animation:none!important; transition:none!important } }
`

function Plus() {
  return <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 2v16M2 10h16" stroke="currentColor" strokeWidth="1.8"/>
  </svg>
}

export default function Press() {
  const [returning,setReturning] = useState(false)
  const [secret,setSecret] = useState("")
  const [files,setFiles] = useState<string[]>([])
  const [drag,setDrag] = useState(false)
  const [notice,setNotice] = useState("")
  const [expiry,setExpiry] = useState("24 hours")
  const [menu,setMenu] = useState(false)
  const [ready,setReady] = useState(false)
  const [copied,setCopied] = useState(false)
  const [topic,setTopic] = useState<(typeof topics)[number]>()
  const editor = useRef<HTMLTextAreaElement>(null)
  const picker = useRef<HTMLInputElement>(null)
  const url = useRef<HTMLInputElement>(null)

  function add(items:FileList | null) {
    if (!items?.length || ready || topic) return
    setFiles([...files,...Array.from(items,file=>file.name)])
    setNotice("")
  }
  function create() {
    if (!secret.trim() && !files.length) {
      setNotice("Paste a secret or add a file first.")
      editor.current?.focus()
      return
    }
    setReady(true)
    setMenu(false)
    setSecret("")
    setFiles([])
    setNotice("")
  }
  async function copy() {
    if (!url.current) return
    try {
      await navigator.clipboard.writeText(url.current.value)
      setCopied(true)
      setNotice("")
    } catch {
      url.current?.select()
      setNotice("Copy the selected link with your keyboard.")
    }
  }
  function toggle(info:typeof topic) {
    setMenu(false)
    setReturning(true)
    setTopic(topic === info ? undefined : info)
  }

  return <main className="press" onKeyDown={event=>{
    if(event.key==="Escape"){setMenu(false); setTopic(undefined)}
  }}>
    <style>{style}</style>
    <header data-name="masthead">
      <div className="brand">
        <svg width="37" height="34" viewBox="0 0 37 34" fill="currentColor" aria-hidden="true">
          <path d="M10 1h27l-7 9H12l5 6H2L0 13zM27 33H0l7-9h18l-5-6h15l2 3z"/>
        </svg>
        SecureSend
      </div>
      <nav>
        {topics.slice(0,3).map(info=><button key={info.title} aria-expanded={topic===info} onClick={()=>toggle(info)}>{info.title}</button>)}
      </nav>
    </header>
    <section className="stage" data-name="stage">
      <div className="headline" data-name="headline">
        <h1>One link<span>.</span><br/>One read<span>.</span></h1>
        <p>Send a secret or a file. The link stops<br/>working as soon as it’s opened.</p>
      </div>
      <div className={drag ? "tool drag" : "tool"} data-name="tool"
        onDragOver={event=>{event.preventDefault(); if (!topic && !ready) setDrag(true)}}
        onDragLeave={event=>{if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDrag(false)}}
        onDrop={event=>{event.preventDefault();setDrag(false);add(event.dataTransfer.files)}}>
        {topic ? <aside className="detail enter" key={topic.title}>
          <h2>{topic.title}</h2><p>{topic.body}</p>
          <button data-name="back" onClick={()=>setTopic(undefined)}>
            <svg width="22" height="18" viewBox="0 0 22 18" fill="none"><path d="M21 9H2m7-7L2 9l7 7" stroke="currentColor" strokeWidth="1.7"/></svg>
            {ready ? "Back to your link" : "Back to your secret"}
          </button>
        </aside> : ready ? <div className="page result enter" data-name="result">
          <h2>Link ready.</h2>
          <input readOnly ref={url} aria-label="Your link" onClick={event=>event.currentTarget.select()} value="https://send.invalid/s/Pr8Jk#t2mX5jW9"/>
          <p>Anyone with the full link can open it once.<br/>Expires in {expiry} if unopened.</p>
          {notice && <div role="status" className="notice enter">{notice}</div>}
          <button className="again" data-name="reset" onClick={()=>{
            setReturning(true);setReady(false);setCopied(false);setExpiry("24 hours");setNotice("")
          }}><Plus/>New secret</button>
          <button className="submit" data-name="copy" onClick={copy}>
            <span className="enter" key={String(copied)}>{copied ? "Copied" : "Copy link"}</span>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2">
              {copied ? <path d="m3 14 7 7L25 6"/> : <path d="M9 10h15v15H9zM3 19V3h15"/>}
            </svg>
          </button>
        </div> : <div className={returning ? "page enter" : "page"} data-name="compose">
          <div className="editor">
            <textarea data-name="text" ref={editor} spellCheck={false} aria-label="Paste a secret"
              placeholder={drag ? "Drop files here" : "Paste a secret"} value={secret}
              onChange={event=>{setSecret(event.target.value); setNotice("")}}
              onKeyDown={event=>{if (event.key==="Enter" && (event.metaKey || event.ctrlKey)) create()}}/>
            {notice && <div className="notice enter" role="status">{notice}</div>}
            {files.length>0 && <div className="files">
              {files.map((file,i)=><button key={i} className="enter" aria-label={`Remove ${file}`} onClick={()=>setFiles(files.filter((_,index)=>index!==i))}>
                <span>{file}</span> ×
              </button>)}
            </div>}
          </div>
          <div className="toolbar">
            <input ref={picker} type="file" hidden multiple onChange={event=>{add(event.target.files);event.target.value=""}}/>
            <button data-name="attach" onClick={()=>picker.current?.click()}><Plus/>Add files</button>
            <div className="expiry" onBlur={event=>{ if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false) }}>
              <button data-name="expiry" aria-expanded={menu} onClick={()=>setMenu(!menu)}>
                <span key={expiry} className={expiry==="24 hours" ? "" : "enter"}>Expires in {expiry}</span>
                <svg width="16" height="16" fill="none"><path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.7"/></svg>
              </button>
              {menu && <div className="choices enter">
                {["1 hour","24 hours","72 hours"].map(time=><button key={time} onClick={()=>{setExpiry(time);setMenu(false)}}>
                  {time}{time===expiry && <span>✓</span>}
                </button>)}
              </div>}
            </div>
          </div>
          <button className="submit" data-name="create" onClick={create}>
            Create link
            <svg width="46" height="28" viewBox="0 0 46 28" fill="none">
              <path d="M1 14h43M32 2l12 12-12 12" stroke="currentColor" strokeWidth="2.25"/>
            </svg>
          </button>
        </div>}
      </div>
    </section>
    <footer data-name="questions">
      {topics.slice(3).map(info=><button key={info.title} aria-expanded={topic===info} onClick={()=>toggle(info)}>
        {info.title}<Plus/>
      </button>)}
    </footer>
  </main>
}
