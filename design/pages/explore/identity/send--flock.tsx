import "kit/explore/identity/quiet/fonts.css"
import { knob } from "spool"
import { useRef, useState } from "react"

export const size = { w: 1440, h: 900 }
export const states = {
  written: { phase: "written" },
  created: { phase: "created" },
}

const link = "https://securesend.invalid/o/r8Kq2fWn#Zt4uP0aYx3mHcL9vEw"
const sample = "DB_PASSWORD=plum-harbor-4471\nDB_USER=deploy"
const spans = ["1 hour", "1 day", "7 days"]

const look = `
.flock {
  --ground: #0b1110;
  --field: #101917;
  --rule: #1f2c29;
  --rule2: #2d3d39;
  --ink: #e9f1ee;
  --ink2: #a5b5b0;
  --ink3: #6f817c;
  --teal: #5fd9c2;
  --deep: #062a24;
  --ease: cubic-bezier(.22,.8,.24,1);
  width: 1440px; height: 900px; overflow: hidden;
  background: var(--ground); color: var(--ink);
  font: 400 16px/1.5 "Inter Tight", system-ui, sans-serif;
  letter-spacing: -.005em;
  display: flex; flex-direction: column; align-items: center;
}
.flock * { box-sizing: border-box }
.flock button, .flock textarea { font: inherit; color: inherit; letter-spacing: inherit; background: none; border: 0; padding: 0; margin: 0 }
.flock button { cursor: pointer; transition: background-color .2s, color .2s, transform .18s var(--ease), border-color .2s }
.flock button:focus-visible, .flock label:focus-within { outline: 2px solid var(--teal); outline-offset: 3px }
.flock button:disabled { cursor: default }

.flock .top { width: 100%; height: 88px; padding: 0 64px; display: flex; align-items: center; justify-content: space-between }
.flock .brand { display: flex; align-items: center; gap: 11px; font: 650 19px/1 "Bricolage Grotesque", sans-serif; letter-spacing: -.03em }
.flock .brand i { display: block; width: 6px; height: 5px; position: absolute; background: var(--teal); clip-path: polygon(100% 50%, 0 0, 30% 50%, 0 100%); transform: rotate(-12deg) }
.flock .brand span { position: relative; width: 24px; height: 24px }
.flock nav { display: flex; gap: 34px; font-size: 15px; color: var(--ink2) }
.flock nav a { color: inherit; text-decoration: none; transition: color .2s }
.flock nav a:hover { color: var(--ink) }

.flock .sky { position: relative; width: 260px; height: 96px; margin-top: 74px }
.flock .bird {
  position: absolute; left: 0; top: 0; width: 14px; height: 12px; margin: -6px 0 0 -7px;
  background: var(--ink3);
  clip-path: polygon(100% 50%, 0 0, 32% 50%, 0 100%);
  transform: translate(var(--sx), var(--sy)) rotate(var(--sr));
  transition: transform .95s var(--ease) var(--delay), background-color .6s ease var(--delay);
}
.flock .bird.lit { background: #8fa7a0 }
.flock[data-phase=written] .bird {
  transform: translate(calc(var(--sx) * .6 + var(--fx) * .4), calc(var(--sy) * .6 + var(--fy) * .4)) rotate(calc(var(--sr) * .55 - 20deg));
}
.flock[data-phase=created] .bird { transform: translate(var(--fx), var(--fy)) rotate(-12deg); background: var(--teal) }
.flock[data-phase=created].away .bird { transform: translate(calc(var(--fx) + 24px), calc(var(--fy) - 5px)) rotate(-12deg); transition-delay: calc(var(--delay) * .4) }

.flock h1 { margin: 26px 0 0; font: 640 76px/1 "Bricolage Grotesque", sans-serif; letter-spacing: -.034em; text-align: center }
.flock h1 span { color: var(--ink3) }
.flock .lede { margin: 20px 0 0; max-width: 500px; text-align: center; font-size: 18px; line-height: 1.5; color: var(--ink2) }

.flock .box {
  margin-top: 42px; width: 640px; height: 256px; border-radius: 24px;
  background: var(--field); border: 1px solid var(--rule);
  display: flex; flex-direction: column; transition: border-color .25s;
}
.flock .box:focus-within { border-color: var(--rule2) }
.flock .box.over { border-color: var(--teal) }
.flock textarea {
  flex: 1; resize: none; outline: 0; padding: 24px 26px 8px; min-height: 0;
  font: 400 15px/1.6 "JetBrains Mono", ui-monospace, monospace; color: var(--ink); caret-color: var(--teal);
}
.flock textarea::placeholder { color: var(--ink3); font-family: "Inter Tight", sans-serif; font-size: 17px }
.flock .files { display: flex; gap: 8px; padding: 0 22px; min-height: 34px; align-items: center }
.flock .chip { display: inline-flex; align-items: center; gap: 8px; height: 30px; padding: 0 6px 0 12px; border-radius: 15px; background: #18241f; font-size: 13px; color: var(--ink2); animation: flock-in .3s var(--ease) both }
.flock .chip button { width: 20px; height: 20px; border-radius: 10px; display: grid; place-items: center; color: var(--ink3) }
.flock .chip button:hover { background: #24332f; color: var(--ink) }
.flock .bar { display: flex; align-items: center; gap: 8px; padding: 12px 12px 12px 14px }
.flock .pill {
  height: 38px; padding: 0 14px; border-radius: 19px; display: inline-flex; align-items: center; gap: 8px;
  font-size: 14px; color: var(--ink2); border: 1px solid var(--rule); cursor: pointer; transition: border-color .2s, color .2s, transform .18s var(--ease)
}
.flock .pill:hover { color: var(--ink); border-color: var(--rule2) }
.flock .pill:active { transform: scale(.96) }
.flock .pill input { position: absolute; width: 1px; height: 1px; opacity: 0 }
.flock .span { overflow: hidden; height: 20px; display: inline-block; position: relative; width: 50px; text-align: left }
.flock .span b { font-weight: 500; color: var(--ink); display: block; animation: flock-roll .32s var(--ease) both }
.flock .sample { font-size: 14px; color: var(--ink3); padding: 0 10px; height: 38px; border-radius: 19px }
.flock .sample:hover { color: var(--teal) }
.flock .go {
  margin-left: auto; height: 44px; padding: 0 22px; border-radius: 22px;
  background: var(--teal); color: var(--deep); font: 600 16px/1 "Bricolage Grotesque", sans-serif; letter-spacing: -.01em;
  display: inline-flex; align-items: center; gap: 10px;
}
.flock .go:enabled:hover { background: #7fe8d4 }
.flock .go:enabled:active { transform: scale(.97) }
.flock .go:disabled { background: #18231f; color: var(--ink3) }
.flock .go i { width: 9px; height: 8px; background: currentColor; clip-path: polygon(100% 50%, 0 0, 32% 50%, 0 100%); transition: transform .3s var(--ease) }
.flock .go:enabled:hover i { transform: translateX(3px) }

.flock .done { flex: 1; display: flex; flex-direction: column; padding: 26px 26px 18px; animation: flock-in .4s var(--ease) .35s both }
.flock .done header { display: flex; align-items: flex-start; justify-content: space-between }
.flock .done h2 { margin: 0; font: 600 24px/1.2 "Bricolage Grotesque", sans-serif; letter-spacing: -.025em }
.flock .done p { margin: 6px 0 0; color: var(--ink2); font-size: 15px }
.flock .url { margin-top: auto; display: flex; align-items: center; gap: 10px; height: 60px; padding: 0 8px 0 20px; border-radius: 30px; background: #0a1210; border: 1px solid var(--rule) }
.flock .url code { flex: 1; font: 400 14px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis }
.flock .url code em { font-style: normal; color: var(--teal) }
.flock .url .go { margin: 0; min-width: 132px; justify-content: center }
.flock .url .go.copied { background: #123a33; color: var(--teal) }
.flock .done .holds { margin: 14px 0 0 2px; display: flex; gap: 8px; align-items: center; font-size: 14px; color: var(--ink3) }
.flock .holds i { width: 7px; height: 6px; background: var(--teal); clip-path: polygon(100% 50%, 0 0, 32% 50%, 0 100%); transform: rotate(-12deg) }
.flock .again { font-size: 14px; color: var(--ink3); height: 30px; padding: 0 12px; margin: -2px -10px 0 0; border-radius: 15px; border: 1px solid var(--rule) }
.flock .again:hover { color: var(--ink) }

.flock .fine { margin-top: 20px; font-size: 14px; color: var(--ink3) }
@keyframes flock-in { from { opacity: 0; transform: translateY(6px) } }
@keyframes flock-roll { from { transform: translateY(100%); opacity: 0 } }
@media (prefers-reduced-motion: reduce) {
  .flock *, .flock .bird { transition: none !important; animation: none !important }
}
`

type Bird = { sx: string; sy: string; sr: string; fx: string; fy: string; delay: string }

const birds: Bird[] = [
  { sx: "204px", sy: "30px", sr: "-20deg", fx: "162px", fy: "29px", delay: "0ms" },
  { sx: "40px", sy: "70px", sr: "40deg", fx: "149px", fy: "39px", delay: "24ms" },
  { sx: "236px", sy: "64px", sr: "-150deg", fx: "146px", fy: "25px", delay: "48ms" },
  { sx: "82px", sy: "22px", sr: "15deg", fx: "136px", fy: "49px", delay: "72ms" },
  { sx: "176px", sy: "84px", sr: "110deg", fx: "131px", fy: "21px", delay: "96ms" },
  { sx: "14px", sy: "36px", sr: "-60deg", fx: "124px", fy: "59px", delay: "120ms" },
  { sx: "120px", sy: "60px", sr: "200deg", fx: "115px", fy: "18px", delay: "144ms" },
  { sx: "206px", sy: "10px", sr: "-100deg", fx: "111px", fy: "69px", delay: "168ms" },
  { sx: "64px", sy: "88px", sr: "70deg", fx: "100px", fy: "13px", delay: "192ms" },
]

const mark = [
  ["20.5px", "4.7px"], ["15.5px", "8.7px"], ["14.3px", "3.2px"], ["10.4px", "12.6px"], ["8.1px", "1.6px"], ["5.4px", "16.6px"], ["1.9px", "0px"],
]

function Flight() {
  return <div className="sky" data-name="flight" aria-hidden="true">
    {birds.map((bird, index) => (
      <i key={bird.fx + bird.fy} className={index % 3 === 0 ? "bird lit" : "bird"} style={{
        "--sx": bird.sx, "--sy": bird.sy, "--sr": bird.sr, "--fx": bird.fx, "--fy": bird.fy, "--delay": bird.delay,
      } as React.CSSProperties} />
    ))}
  </div>
}

function Mark() {
  return <span aria-hidden="true">
    {mark.map(([left, top]) => <i key={left + top} style={{ left, top }} />)}
  </span>
}

function Close() {
  return <svg width="10" height="10" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true"><path d="m2 2 6 6m0-6-6 6" /></svg>
}

function Clip() {
  return <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    <path d="M10.5 4.5 5.4 9.6a1.4 1.4 0 0 0 2 2l5.3-5.3a2.8 2.8 0 0 0-4-4L3.4 7.6a4.2 4.2 0 0 0 6 6l4.1-4.1" />
  </svg>
}

function contents(text: string, files: string[]) {
  const lines = text.trim() ? text.trim().split("\n").length : 0
  const parts = []
  if (lines) parts.push(lines === 1 ? "1 line of text" : lines + " lines of text")
  if (files.length) parts.push(files.length === 1 ? files[0] : files.length + " files")
  return "Holds " + parts.join(" and ") + ", encrypted in this tab."
}

export default function SendFlock() {
  const start = knob("phase", "empty", { options: ["empty", "written", "created"] })
  const [text, setText] = useState(start === "empty" ? "" : sample)
  const [files, setFiles] = useState<string[]>(start === "created" ? ["staging.env"] : [])
  const [span, setSpan] = useState(1)
  const [made, setMade] = useState(start === "created")
  const [copied, setCopied] = useState(false)
  const [over, setOver] = useState(false)
  const input = useRef<HTMLTextAreaElement>(null)
  const ready = text.trim().length > 0 || files.length > 0
  const phase = made ? "created" : ready ? "written" : "empty"

  function create() {
    if (ready) setMade(true)
  }
  function copy() {
    navigator.clipboard?.writeText(link).catch(() => undefined)
    setCopied(true)
  }
  function reset() {
    setMade(false)
    setCopied(false)
    setText("")
    setFiles([])
    requestAnimationFrame(() => input.current?.focus())
  }
  function add(list: FileList | null) {
    if (list) setFiles(current => [...current, ...Array.from(list, file => file.name)])
  }

  return <main className={copied ? "flock away" : "flock"} data-phase={phase}>
    <style>{look}</style>
    <header className="top" data-name="nav">
      <div className="brand"><Mark />SecureSend</div>
      <nav>
        <a href="#integrations">Integrations</a>
        <a href="#security">Security</a>
        <a href="#self-host">Self-host</a>
      </nav>
    </header>

    <Flight />

    <h1 data-name="heading">Pass it on. <span>Once.</span></h1>
    <p className="lede" data-name="lede">Paste a secret or add a file. It is locked in this browser before it leaves, and the link opens one time.</p>

    <section className={over ? "box over" : "box"} data-name="composer"
      onDragOver={event => { event.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={event => { event.preventDefault(); setOver(false); if (!made) add(event.dataTransfer.files) }}
      onKeyDown={event => { if ((event.metaKey || event.ctrlKey) && event.key === "Enter") create() }}>
      {made ? <div className="done" data-name="link">
        <header>
          <div>
            <h2>Your link is ready.</h2>
            <p>It opens once, within {spans[span]}. Then our copy is deleted.</p>
          </div>
          <button className="again" data-name="again" onClick={reset}>Send another</button>
        </header>
        <div className="url">
          <code>https://securesend.invalid/o/r8Kq2fWn<em>#Zt4uP0aYx3mHcL9vEw</em></code>
          <button className={copied ? "go copied" : "go"} data-name="copy" onClick={copy}>{copied ? "Copied" : "Copy link"}</button>
        </div>
        <p className="holds"><i />{contents(text, files)}</p>
      </div> : <>
        <textarea ref={input} data-name="secret" value={text} spellCheck={false} aria-label="Secret"
          placeholder="Paste a secret, or drop a file here" onChange={event => setText(event.target.value)} />
        <div className="files">
          {files.map((name, index) => <span className="chip" key={name + index}>{name}
            <button aria-label={"Remove " + name} onClick={() => setFiles(current => current.filter((_, at) => at !== index))}><Close /></button>
          </span>)}
        </div>
        <div className="bar" data-name="controls">
          <label className="pill" data-name="attach"><Clip />Add files
            <input type="file" multiple onChange={event => { add(event.target.files); event.target.value = "" }} />
          </label>
          <button className="pill" data-name="expiry" aria-label={"Expires in " + spans[span] + ", change"} onClick={() => setSpan((span + 1) % spans.length)}>
            Expires in <span className="span"><b key={span}>{spans[span]}</b></span>
          </button>
          {!ready && <button className="sample" data-name="sample" onClick={() => setText(sample)}>Try a sample</button>}
          <button className="go" data-name="create" disabled={!ready} onClick={create}>Create link<i /></button>
        </div>
      </>}
    </section>

    <p className="fine" data-name="caveat">Anyone with the full link can open it.</p>
  </main>
}
