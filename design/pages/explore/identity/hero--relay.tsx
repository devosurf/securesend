import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import { useRef, useState } from "react"

export const size = { w: 1440, h: 900 }

const style = `
.relay {
  --ink: #f3f5ef;
  --quiet: #a3afad;
  --lit: #72f6cf;
  color: var(--ink);
  font: 16px/1.5 "Geist Variable", sans-serif;
  letter-spacing: -.025em;
  width: 1440px; height: 900px;
  position:relative; isolation:isolate; overflow:hidden;
  background: radial-gradient(ellipse at 50% 56%, #10211f 0, #090f0e 34%, #060909 66%);
}
.relay * {box-sizing:border-box}
.relay button {display:inline-flex; align-items:center; justify-content:center; gap:9px; font:inherit; letter-spacing:inherit; cursor:pointer; padding:0; color:inherit; border:0; background:none; transition:background .22s,color .22s,transform .22s}
.relay button:hover {color:var(--lit)}
.relay button:active {transform:scale(.97)}
.relay button:focus-visible {outline:2px solid var(--lit); outline-offset:3px}
.relay header {height:112px; display:flex;align-items:center;justify-content:space-between;margin: 0 78px}
.relay nav {display:flex;align-items:center;gap:38px;color:#c6cecb; font-size:15px; font-weight:480}
.relay .wordmark {display:flex; align-items:center; gap:9px; letter-spacing:-1.3px; font-weight:675; font-size:23px}
.relay .hands {position:absolute; inset:0; pointer-events:none; z-index:-1}
.relay .take {transition:transform .65s cubic-bezier(.58,.01,.27,1), opacity .65s}
.relay .give {transition:transform .65s cubic-bezier(.58,.01,.27,1), opacity .65s}
.relay.ready .give {transform:translate(24px,-16px); opacity:.62}
.relay.ready .take {transform:translate(20px,-16px)}
.relay .pass {transform: translate(1087px,437px);transition: transform .75s cubic-bezier(.7,0,.2,1)}
.relay.ready .pass {transform: translate(311px,476px)}
.relay .intro {text-align:center; margin:81px 0 46px}
.relay h1 {font-weight:585; font-size:82px; line-height:1.04; letter-spacing:-4.6px; margin:0}
.relay .intro p {margin:20px auto 0; color:#b5c1bd; font-size:20px; letter-spacing:-.55px}
.relay .box {margin:auto; width:626px; position:relative}
.relay .surface {height:310px; border-radius:26px; border:1px solid #374441; background:linear-gradient(155deg,#1a2422,#121a19 75%); display:flex;flex-direction:column; transition:border-color .22s,background .22s}
.relay .surface:focus-within {border-color:#5a9383}
.relay textarea {display:block; flex:1; background:transparent; color:var(--ink); width:100%; min-height:0; outline:none; resize:none; border:none; font:18px/1.5 "Geist Variable"; letter-spacing:-.4px; padding:26px 28px 8px; caret-color: var(--lit)}
.relay textarea::placeholder {color:#96a49f}
.relay .attach {display:flex; align-items:center; padding:10px 24px 20px; gap:10px; height:62px; font-size:14px; color:#cad4d1}
.relay .attach button {flex:none}
.relay .file {max-width:230px;padding:6px 12px; background:#253830; border-radius:20px}
.relay .file span {white-space:nowrap; overflow:hidden; text-overflow:ellipsis}
.relay .tray {display:flex; gap:8px; overflow:auto; scrollbar-width:thin}
.relay .bar {border-top:1px solid #2e3936;display:flex;justify-content:space-between;align-items:center;padding:16px 18px 16px 26px;position:relative; font-size:15px;color:#c5cecb}
.relay .main {background:var(--lit); color:#06241b; height:52px; min-width:166px; padding:0 24px; gap:18px; border-radius:30px;font-weight:625;font-size:16px}
.relay .main:hover {background:#a2ffe4; color:#04120e}
.relay .menu {position:absolute; bottom:68px; left:14px; padding:6px; border-radius:18px; border:1px solid #35443e; background:#1b2825;width:186px}
.relay .menu button {width:100%;height:42px;padding:0 13px;border-radius:12px;justify-content:space-between}
.relay .menu button:hover {background:#243a34}
.relay .hint {color:#92a19b; font-size:14px;text-align:center;margin:20px auto 0}
.relay .success {flex:1;display:grid;align-content:center;gap:18px;padding:0 28px}
.relay .success h2 {display:flex;align-items:center;gap:10px; font-size:24px; letter-spacing:-.9px; font-weight:540;margin:0}
.relay .success input {width:100%; font:15px "Geist Mono Variable";padding:18px; border:1px solid #283833; background:#0b1411;border-radius:14px;color:var(--lit)}
.relay .info {position:absolute;z-index:2;inset:0;display:grid;place-items:center;background:#030807cd}
.relay .info article {background:#14201d; border:1px solid #35443e; padding:36px;width:460px;border-radius:26px}
.relay .info h2 {font-size:30px;font-weight:545;letter-spacing:-1px;margin:0 0 16px}
.relay .info p {color:#bccac5;line-height:1.65;margin:0 0 28px}
.relay .appear {animation:relay-in .28s ease-out both}
.relay .warn {color:#ffb79c}
.relay .drop {position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;border:2px dashed var(--lit);border-radius:26px;background:#0b1c19;font-size:24px}
@keyframes relay-in {from {transform:translateY(7px);opacity:0}}
@media(prefers-reduced-motion: reduce){.relay * {transition:none!important;animation:none!important}}
`

function Mark() {
  return <svg width="34" height="34" viewBox="0 0 34 34" fill="#72f6cf" aria-hidden="true">
    <path d="M1 17 10 5h14l-9 12zM10 29l9-12h14l-9 12z"/>
  </svg>
}

function Hands() {
  return <svg className="hands" viewBox="0 0 1440 900" width="1440" height="900" aria-hidden="true">
    <defs>
      <linearGradient id="top" x1="0" y1="0" x2=".28" y2="1">
        <stop stopColor="#111"/><stop offset=".52" stopColor="#444"/><stop offset=".88" stopColor="#a4a4a4"/><stop offset="1" stopColor="#ededed"/>
      </linearGradient>
      <linearGradient id="knuckle" x1=".7" y1=".1" x2=".2" y2=".84">
        <stop stopColor="#191919"/><stop offset=".44" stopColor="#555"/><stop offset=".86" stopColor="#adadad"/><stop offset="1" stopColor="#fff"/>
      </linearGradient>
      <linearGradient id="palm" x1=".2" y1="0" x2=".56" y2=".88">
        <stop stopColor="#fff"/><stop offset=".29" stopColor="#888"/><stop offset=".63" stopColor="#343434"/><stop offset="1" stopColor="#050505"/>
      </linearGradient>
      <linearGradient id="finger" x1=".3" y1="0" x2=".78" y2=".9">
        <stop stopColor="#fff"/><stop offset=".4" stopColor="#aaa"/><stop offset=".8" stopColor="#484848"/><stop offset="1" stopColor="#111"/>
      </linearGradient>
      <linearGradient id="print" x1="0" y1="0" x2="1" y2=".1">
        <stop stopColor="#164d41"/><stop offset=".21" stopColor="#2c9e80"/><stop offset=".46" stopColor="#58c7a6"/><stop offset=".58" stopColor="#94ffdb"/><stop offset=".78" stopColor="#4bc09d"/><stop offset="1" stopColor="#19614e"/>
      </linearGradient>
      <radialGradient id="screen">
        <stop stopColor="white"/><stop offset=".58" stopColor="#999"/><stop offset="1" stopColor="black"/>
      </radialGradient>
      <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(29)">
        <rect width="5" height="5" fill="url(#screen)"/>
      </pattern>
      <filter id="contrast" colorInterpolationFilters="sRGB">
        <feComponentTransfer>
          <feFuncR type="linear" slope="10" intercept="-4.67"/>
          <feFuncG type="linear" slope="10" intercept="-4.67"/>
          <feFuncB type="linear" slope="10" intercept="-4.67"/>
        </feComponentTransfer>
      </filter>
      <mask id="etch">
        <g filter="url(#contrast)">
          <rect width="1440" height="900" fill="black"/>
          <g className="give">
            <path fill="url(#top)" d="M1465 327 1363 388Q1348 415 1322 429L1292 436 1250 475C1237 486 1210 479 1220 465L1253 428 1293 365Z"/>
            <path fill="url(#top)" stroke="#161616" strokeWidth="3" d="M1409 319Q1367 366 1346 385L1297 409 1242 452C1223 465 1194 456 1207 440L1245 406 1303 356Z"/>
            <path fill="url(#knuckle)" stroke="#161616" strokeWidth="3" d="M1389 315 1341 367Q1322 386 1298 390L1262 398 1204 430C1186 441 1160 432 1166 419Q1169 413 1208 389L1264 354Z"/>
            <path fill="url(#top)" d="M1503 133 1385 219Q1364 235 1334 237L1260 248Q1244 249 1236 261L1173 321Q1162 329 1153 347L1123 391Q1100 408 1112 421C1120 430 1142 421 1153 408L1198 360 1252 333Q1273 330 1294 333L1331 349Q1382 371 1414 340L1509 297Z"/>
            <path fill="url(#knuckle)" d="M1493 281 1408 343Q1390 358 1356 367L1300 378Q1285 383 1274 399L1242 465C1236 486 1215 494 1202 490Q1195 487 1198 473L1212 415Q1215 406 1225 395L1261 338Q1277 318 1317 309L1380 293Z"/>
            <path fill="#121212" d="M1197 354Q1242 320 1274 318L1260 337Q1234 340 1197 354M1219 409Q1223 401 1246 408Q1225 403 1219 409M1166 336Q1184 333 1194 350Q1185 330 1166 336M1287 365Q1359 343 1386 314Q1364 330 1324 333Z"/>
            <path fill="#aaa" d="M1113 413Q1113 402 1135 386Q1148 388 1147 397Q1126 417 1113 413"/>
            <path fill="#a0a0a0" d="M1199 483Q1199 457 1209 452Q1217 456 1215 468L1207 485Z"/>
          </g>
          <g className="take">
            <path fill="url(#palm)" d="M-46 690 76 626Q94 615 115 582L184 539 237 498Q256 482 263 497Q271 507 248 534L210 568 169 629 83 713Z"/>
            <path fill="url(#finger)" d="M119 669 210 616Q236 609 248 597L269 573 289 541C297 526 315 531 312 552Q310 572 288 605L259 638Q222 662 197 674Z"/>
            <path fill="url(#finger)" stroke="#181818" strokeWidth="3" d="M115 682 229 625 292 602Q310 590 329 572C341 561 362 568 350 587Q342 600 322 614L284 647 207 689Z"/>
            <path fill="url(#finger)" stroke="#181818" strokeWidth="3" d="M116 701 230 653 281 637Q304 630 339 613C365 601 374 620 355 634L307 665Q296 671 266 680L200 708Z"/>
            <path fill="url(#palm)" d="M-53 706 63 638Q73 629 92 619L135 588Q154 572 173 569L218 550Q244 542 248 556Q252 569 229 587L198 611Q191 618 215 626L258 649 302 656 335 647Q352 643 357 655Q361 665 338 675L308 692Q296 697 285 697L233 703Q178 722 141 735L-35 859Z"/>
            <path fill="url(#finger)" d="M73 657Q102 610 135 589L175 565 211 551Q240 537 247 553Q254 565 229 587L196 611Q175 625 166 660Q147 690 86 706Z"/>
            <path fill="#181818" d="M143 612Q174 599 194 616Q177 594 143 612M92 706Q156 697 168 656Q145 690 92 706M205 691Q261 670 312 664Q288 661 205 691M101 634Q95 650 104 673Q102 644 109 627Z"/>
            <path fill="#ddd" d="M216 550Q239 540 246 552L224 569Q211 568 208 559Z"/>
          </g>
          <rect width="1440" height="900" fill="url(#dots)" opacity=".46"/>
        </g>
      </mask>
      <radialGradient id="halo">
        <stop stopColor="#3bf8ba" stopOpacity=".17"/><stop offset="1" stopColor="#3bf8ba" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <rect mask="url(#etch)" width="1440" height="900" fill="url(#print)"/>
    <g className="pass">
      <circle r="137" fill="url(#halo)"/>
      <path d="M-21 0 -7-18H14L0 0ZM-14 18 0 0H21L7 18Z" fill="#75ffcd"/>
    </g>
  </svg>
}

const info = {
  "Integrations": "Share a one-time link in Slack, or use the SecureSend CLI to pass a secret to an agent without putting it in the prompt.",
  "Security": "Your browser encrypts the secret before it leaves this device. The key stays in the link. Anyone with the full link can open it once, so send it privately.",
  "Self-host": "Run SecureSend on your own server with Docker and Postgres. Your instance stores the encrypted data. The key travels in the link.",
}

const link = "https://send.invalid/s/zm4X73#u2Dr9sQnTW9a"

export default function Relay() {
  const [secret, type] = useState("")
  const [files, attach] = useState<string[]>([])
  const [drag, drop] = useState(false)
  const [error, warn] = useState(false)
  const [ready, create] = useState(false)
  const [again, reset] = useState(false)
  const [copied, copy] = useState(false)
  const [expiry, expire] = useState("24 hours")
  const [menu, open] = useState(false)
  const [panel, show] = useState<keyof typeof info | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const result = useRef<HTMLInputElement>(null)
  function add(selection: FileList | null) {
    if (!selection?.length) return
    attach([...files, ...Array.from(selection, file => file.name)])
    warn(false)
  }
  function submit() {
    open(false)
    if (!files.length && !secret.trim()) {
      warn(true)
      field.current?.focus()
      return
    }
    create(true)
    type("")
    attach([])
  }

  return <main className={ready ? "relay ready" : "relay"} onKeyDown={event => {
    if (event.key === "Escape") { show(null); open(false) }
  }} onClick={() => open(false)}>
    <style>{style}</style>
    <Hands/>
    <header data-name="top">
      <div className="wordmark"><Mark/>SecureSend</div>
      <nav>{(["Integrations", "Security", "Self-host"] as const).map(item =>
        <button key={item} onClick={() => show(item)}>{item}</button>)}</nav>
    </header>
    <div data-name="heading" className="intro">
      <h1>Pass a <span className="text-[#72f6cf]">secret.</span></h1>
      <p>Give a person or an agent a link that opens once.</p>
    </div>
    <section data-name="composer" className="box">
      {ready ? <div className="surface appear" key="done">
        <div className="success">
          <h2>Your link is ready.</h2>
          <input ref={result} aria-label="One-time link" value={link} readOnly onFocus={event => event.target.select()} />
        </div>
        <div className="bar">
          <button data-name="reset" onClick={() => { create(false); copy(false); reset(true) }}>Send another</button>
          <button data-name="copy" className="main" onClick={() => { navigator.clipboard.writeText(link).then(() => copy(true)).catch(() => result.current?.select()) }}>
            <span className="appear" key={String(copied)}>{copied ? "Copied" : "Copy link"}</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{copied ? <path d="m4 12 5 5L20 6"/> : <><rect x="8" y="8" width="12" height="13" rx="3"/><path d="M15 5a2 2 0 0 0-2-2H6a3 3 0 0 0-3 3v8q0 2 2 2"/></>}</svg>
          </button>
        </div>
      </div> : <div className={again ? "surface appear" : "surface"} key="compose" onDragOver={event => {event.preventDefault();drop(true)}} onDragLeave={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) drop(false) }} onDrop={event => {
        event.preventDefault()
        drop(false)
        add(event.dataTransfer.files)
      }}>
        <textarea data-name="field" placeholder="Paste a secret..." aria-label="Secret" value={secret} ref={field} onChange={event => { type(event.target.value); warn(false) }} onKeyDown={event => {
          if ((event.metaKey || event.ctrlKey) && event.key === "Enter") submit()
        }}/>
        <div className="attach">
          <input type="file" hidden ref={input} multiple onChange={event => {add(event.target.files); event.target.value = ""}}/>
          <button onClick={() => input.current?.click()}>
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"><path d="M20 11 11 20a6 6 0 0 1-8-9l9-9a4 4 0 0 1 6 6l-9 9a2 2 0 0 1-3-3l8-8"/></svg>
            Add files
          </button>
          <div className="tray">{files.map((file, i) => <button key={i} className="file appear" aria-label="Remove file" onClick={() => attach(files.filter((_, n) => n !== i))}><span>{file}</span> ×</button>)}</div>
        </div>
        <div className="bar">
          <button data-name="expiry" aria-expanded={menu} onClick={event => {event.stopPropagation();open(!menu)}}>
            <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" fill="none" strokeLinecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 7v5l3 2"/></svg>
            <span key={expiry} className={expiry !== '24 hours' ? 'appear' : ''}>Expires in {expiry}</span>
            <svg width="15" height="15" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"><path d="m4 6 4 4 4-4"/></svg>
          </button>
          {menu && <div className="menu appear">{["15 minutes", "1 hour", "24 hours", "3 days"].map(time =>
            <button key={time} onClick={() => expire(time)}>{time}{time === expiry && <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="#72f6cf" strokeWidth="2"><path d="m3 10 5 5 9-10"/></svg>}</button>
          )}</div>}
          <button data-name="create" className="main" onClick={submit}>Create link
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
          </button>
        </div>
        {drag && <div className="drop appear">Drop files here</div>}
      </div>}
      <p className="hint">{error ? <span className="warn appear">Paste a secret or add a file first.</span> : ready ? <span className="appear">Anyone with the full link can open it. It expires in {expiry}.</span> : "Encrypted in your browser. No account needed."}</p>
    </section>
    {panel && <aside data-name="details" className="info appear" onClick={() => show(null)}>
      <article role="dialog" aria-modal="true" aria-label={panel} onClick={event => event.stopPropagation()}>
        <h2>{panel}</h2><p>{info[panel]}</p><button className="main" onClick={() => show(null)}>Close</button>
      </article>
    </aside>}
  </main>
}
