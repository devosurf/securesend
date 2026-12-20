import { useRef, useState } from "react"
import "@fontsource-variable/geist"

export const size = { w: 1440, h: 900 }

const address = "https://securesend.invalid/s/n48Q#sealed"

function Swallow() {
  return (
    <path d="M1 43Q14 39 22 31Q25 23 14 2Q35 13 36 24L43 21Q45 13 62 8Q53 15 51 21Q58 19 61 23L67 24L60 26Q57 31 44 31Q36 32 28 35L15 48L19 38Q12 42 1 43Z" />
  )
}

function Postage() {
  return (
    <svg data-name="postage" className="postage" width="166" height="110" viewBox="0 0 166 110" fill="none" aria-hidden="true">
      <g className="print">
        <path d="M42 6h82v98H42Z" fill="#cfe5cf" stroke="var(--sea)" strokeWidth="4" strokeDasharray=".2 6" strokeLinecap="round" />
        <path d="M47 11h72v88H47Z" stroke="#15443f" />
        <path d="M49 13h68v84H49Z" fill="#3c9586" />
        <path d="M52 56a31 37 0 1 1 62 0v9H52Z" fill="#afe0c6" stroke="#163c3b" />
        <g stroke="#479888" strokeWidth=".7">
          <path d="M83 56 56 35M83 56 61 27M83 56 67 22M83 56 74 20M83 56 82 20M83 56 90 20M83 56 98 23M83 56 105 29M83 56 110 37M83 56 113 46M83 56 53 45M83 56 53 54M83 56 113 53" />
        </g>
        <circle cx="83" cy="56" r="13" fill="#f9edc3" />
        <path d="M49 65 56 58 61 59 68 55 73 58 80 61 94 60 105 53 110 56 117 54V97H49Z" fill="#105550" />
        <path d="M49 63H117V81L111 82 91 93 73 87 49 90Z" fill="#87c7af" />
        <path d="M51 64H112M61 66h11m5 0h8m7 0h24M54 68h25m12 0h19M64 70h10m3 0h8m5 0h14M50 72h13m6 0h12m4 0h27M55 75h14m4 0h19m4 0h21M62 78h17m4 0h5m5 0h18M66 81h9m6 0h22M79 84h17M85 87h11" stroke="#13554d" strokeWidth="1.25" />
        <path d="M76 64h18l-16 2h10l-13 3h12l-9 2h11l-14 3h10" stroke="#f8efbf" />
        <path d="M49 73 56 78 66 81 70 84 78 85 92 94 109 81 117 78V97H49Z" fill="#103636" />
        <g fill="#103636" transform="translate(52 17) rotate(-8 32 24) scale(.93)">
          <Swallow />
          <path d="M21 11 31 27 33 26ZM24 27 30 30 19 35 26 30ZM40 26 55 23 47 26Z" fill="#b9dac5" />
          <circle cx="57" cy="23" r=".95" fill="#f3edc5" />
        </g>
        <path d="m52 20 1-3 1 3 3 1-3 1-1 3-1-3-3-1ZM111 18h3v7m-3 0h5" stroke="#e1edcf" strokeWidth="1.3" />
      </g>
      <g className="postmark" stroke="#83b9aa" strokeWidth="1.5" strokeLinecap="round">
        <path d="M109 60c16-15 33 11 51-4M109 66c16-15 33 11 51-4M109 72c16-15 33 11 51-4M109 78c16-15 33 11 51-4" />
        <g className="seal">
          <circle cx="110" cy="68" r="21" fill="var(--sea)" />
          <circle cx="110" cy="68" r="17" />
          <path d="m101 68 6 6 12-13" strokeWidth="2.5" />
        </g>
      </g>
    </svg>
  )
}

function Info({ label, children }: { label: string; children: string }) {
  return (
    <details name="about-post" onBlur={event => {event.currentTarget.open = false}}>
      <summary>{label}</summary>
      <p>{children}</p>
    </details>
  )
}

export default function Sealed() {
  const [note, setNote] = useState("")
  const [file, setFile] = useState("")
  const [time, setTime] = useState("24 hours")
  const [sent, setSent] = useState(false)
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle")
  const secret = useRef<HTMLTextAreaElement>(null)
  const attach = useRef<HTMLInputElement>(null)
  const link = useRef<HTMLInputElement>(null)

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address)
      setCopy("done")
    } catch {
      link.current?.select()
      setCopy("manual")
    }
  }

  return (
    <div className="sealed" data-sealed={sent}>
      <style>{`
        .sealed {
          --sea:#0d1b1b; --cream:#f6f1dc; --tint:#a0dcc6; --faint:#95a9a2;
          --edge:#3b534d; --book: "Times New Roman",serif;
          height:900px; background:var(--sea); color:var(--cream); color-scheme:dark;
          font: 400 15px/1.5 "Geist Variable",sans-serif; -webkit-font-smoothing:antialiased
        }
        .sealed * { box-sizing:border-box }
        .sealed :where(h1,p) { margin:0 }
        .sealed :where(button,select,input,textarea) { border:0; background:none; padding:0; color:inherit; font:inherit }
        .sealed :where(summary,button,select) { cursor:pointer }
        .sealed :focus-visible { outline:1px solid var(--tint); outline-offset:5px }
        .sealed header {
          display:grid; grid-template-columns:1fr auto 1fr; align-items:center;
          padding: 27px 0; border-bottom:1px solid #293d39; margin:0 62px;
        }
        .sealed nav { display:flex; gap:35px; font-size:14px; color:#d5dbce }
        .sealed nav:last-child { justify-content:flex-end }
        .sealed details { position:relative }
        .sealed summary { list-style:none }
        .sealed summary::-webkit-details-marker { display:none }
        .sealed details p { padding:18px; position:absolute; z-index:1; top:39px; width:243px; background:#172a27; border:1px solid var(--edge) }
        .sealed nav:last-child p { right:0 }
        .sealed .brand { display:flex; align-items:center; gap:9px; font: 27px/1 var(--book); letter-spacing:-.045em }
        .sealed .brand svg { fill:var(--tint); transform:rotate(-10deg) }
        .sealed main { width:580px; margin:0 auto; padding-top:66px; text-align:center }
        .sealed .postage { display:block; margin:0 auto; overflow:visible }
        .sealed .print { transform:rotate(-8deg); transform-origin:83px 55px }
        .sealed .postmark { transform:rotate(-12deg); transform-origin:110px 68px }
        .sealed .seal { transform-origin:110px 68px; transform:scale(1.3); opacity:0 }
        .sealed:has(.draft:focus) .print { transform:rotate(-4deg) }
        .sealed[data-sealed="true"] .seal { transform:scale(1); opacity:1 }
        .sealed[data-sealed="true"] .print { transform:rotate(0) }
        .sealed h1 { margin-top:19px; font: 400 86px/1.04 var(--book); letter-spacing:-.04em; word-spacing:.02em }
        .sealed h1 em { color:var(--tint); letter-spacing:-.047em }
        .sealed .intro { font-size:17px; color:#bdcbc3; letter-spacing:-.012em; margin-top:14px }
        .sealed section { margin-top:45px }
        .sealed .letter {
          border-block: 1px solid var(--edge); height:208px; display:flex; flex-direction:column;
          justify-content:space-between; padding:22px 0 18px; text-align:left
        }
        .sealed .letter:has(.draft:focus) { border-color:var(--tint) }
        .sealed .draft { resize:none; outline:none; width:100%; flex:1; margin-bottom:16px; font: 23px/1.35 var(--book) }
        .sealed .draft::placeholder { opacity:1; color:var(--faint); font-style:italic }
        .sealed .tools,.sealed .tools button,.sealed label,.sealed .action {
          display:flex; align-items:center; justify-content:center; gap:8px;
        }
        .sealed .tools { justify-content:flex-start; font-size:14px; gap:24px; color:#c8d6cd }
        .sealed .tools span { max-width:192px; text-overflow:ellipsis; white-space:nowrap; overflow:hidden }
        .sealed .tools .sample { color:var(--faint); text-decoration:underline; text-underline-offset:4px; text-decoration-color:var(--edge) }
        .sealed label { margin-left:auto; position:relative; gap:6px; color:var(--faint) }
        .sealed label:focus-within { outline:1px solid var(--tint); outline-offset:4px }
        .sealed select { inset:0; opacity:0; width:100%; position:absolute }
        .sealed option { background:var(--sea); color:var(--cream) }
        .sealed b { font-weight:450; color:var(--cream) }
        .sealed .action {
          background:var(--tint); color:#0e322d; height:48px; min-width:169px; border-radius:5px;
          font-weight:550; letter-spacing:-.015em; gap:12px; margin:32px auto 0
        }
        .sealed .action:disabled { background:#7ab6a7; cursor:default }
        .sealed .action:hover:not(:disabled) { background:#c7e9d8 }
        .sealed :is(summary,.tools button,label,.reset):hover { color:var(--tint) }
        .sealed .reset { color:var(--faint); font-size:14px }
        .sealed .notice { margin-top:21px; font:italic 18px var(--book); color:var(--faint) }
        .sealed .result { align-items:center; justify-content:center; gap:16px }
        .sealed .result input { text-align:center; font-size:18px; width:100%; color:var(--tint) }
        .sealed .result p { color:#bdcbc3 }
        @media (prefers-reduced-motion:no-preference) {
          .sealed .print,.sealed .seal { transition:transform .35s ease, opacity .22s ease }
          .sealed .action,.sealed button svg,.sealed .letter { transition:transform .24s,background-color .2s,border-color .2s }
          .sealed .action:active:not(:disabled) { transform:translateY(2px) }
          .sealed .action:hover:not(:disabled) svg { transform:rotate(-8deg) translateY(-2px) }
        }
      `}</style>
      <header data-name="navigation" data-ok="Use local Times for the wordmark with a serif fallback.">
        <nav>
          <Info label="How it works">Paste a note or attach a file. Create a link and send it to the person who needs it.</Info>
          <Info label="Security">Your browser encrypts your secret before sending it. Anyone with the full link can open it once.</Info>
        </nav>
        <div className="brand">
          <svg width="35" height="28" aria-hidden="true" viewBox="0 0 68 50"><Swallow /></svg>
          SecureSend
        </div>
        <nav>
          <Info label="Integrations">Send secrets from Slack, your terminal or the Mac app.</Info>
          <Info label="Self-host">Run your own copy with Docker and Postgres.</Info>
        </nav>
      </header>
      <main data-name="delivery" data-ok="Use local Times for its italic with a serif fallback.">
        <Postage />
        <h1>{sent ? <>Ready to <em>share.</em></> : <>A secret, <em>sealed.</em></>}</h1>
        <p className="intro">{sent ? "Anyone with the full link can open it once." : "Send a note or file with a link that opens once."}</p>
        <section data-name="compose" data-ok="The note uses local Times like the headline.">
          {!sent ? (
            <>
              <div className="letter" onDragOver={event => event.preventDefault()} onDrop={event => {
                event.preventDefault()
                if (event.dataTransfer.files[0]) setFile(event.dataTransfer.files[0].name)
              }}>
                <textarea className="draft" data-name="secret" ref={secret} placeholder="Write or paste your secret…" aria-label="Secret note" spellCheck={false} value={note} onChange={event => setNote(event.target.value)} />
                <div className="tools">
                  <input type="file" hidden ref={attach} onChange={event => {
                    const chosen = event.target.files?.[0]
                    if (chosen) setFile(chosen.name)
                    event.target.value = ""
                  }} />
                  {file ? (
                    <button data-name="remove" aria-label="Remove file" onClick={() => setFile("")}><span>{file}</span> ×</button>
                  ) : (
                    <button data-name="attach" onClick={() => attach.current?.click()}>
                      <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.5">
                        <path d="M7 1V13M1 7H13" />
                      </svg>
                      Add file
                    </button>
                  )}
                  {!file && !note && <button className="sample" data-name="sample" onClick={() => {
                    setNote("The spare key is in the letterbox. See you Sunday!")
                    secret.current?.focus()
                  }}>Try a sample</button>}
                  <label>
                    Expires in <b>{time}</b>
                    <svg aria-hidden="true" width="13" height="12" viewBox="0 0 13 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="m2 4 4.5 4L11 4" />
                    </svg>
                    <select data-name="expiry" aria-label="Expires in" value={time} onChange={event => setTime(event.target.value)}>
                      <option>15 minutes</option><option>1 hour</option><option>24 hours</option>
                    </select>
                  </label>
                </div>
              </div>
              <button data-name="create" className="action" disabled={!note.trim() && !file} onClick={() => {setNote(""); setFile(""); setSent(true)}}>
                <svg aria-hidden="true" width="20" height="17" viewBox="0 0 20 17" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="1" y="2" width="18" height="13" rx="1.5" />
                  <path d="M2 3 10 9 18 3M2 14 8 8M18 14 12 8" />
                </svg>
                Create link
              </button>
              <p className="notice">Encrypted in your browser.</p>
            </>
          ) : (
            <>
              <div className="letter result">
                <input ref={link} aria-label="Your link" value={address} readOnly onClick={event => event.currentTarget.select()} />
                <p role="status">{copy === "manual" ? "Copy the selected link with your keyboard." : "Expires in " + time + " if unopened."}</p>
              </div>
              <button className="action" data-name="copy" onClick={copyAddress}>{copy === "done" ? "Copied" : "Copy link"}</button>
              <button className="reset notice" data-name="reset" onClick={() => {setSent(false); setCopy("idle"); setTime("24 hours")}}>Write another</button>
            </>
          )}
        </section>
      </main>
    </div>
  )
}
