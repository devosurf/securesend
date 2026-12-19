import "./fonts.css"
import "./home.css"
import { Fold } from "./composer"
import { Light } from "./light"
import { Hands } from "./hands"

function Mark() {
  return <svg width="14" height="14" viewBox="0 0 32 32" className="accent" fill="currentColor" aria-hidden="true">
    <path d="M3 4C12 8 22 9 29 4C27 11 25 14 22 14L17 14C17 19 18 23 11 29C13 21 8 11 3 4Z" />
  </svg>
}

export function Home({ artwork }: { artwork: "still" | "light" | "handoff" }) {
  return <div className="quiet" data-art={artwork}>
    {artwork === "light" && <Light />}
    {artwork === "handoff" && <Hands />}
    <header data-name="header">
      <div className="brand"><Mark />SecureSend</div>
      <nav><span>Integrations</span><span>Security</span><span>Self-host</span></nav>
    </header>
    <Fold />
    <section className="next" data-name="how-it-works">
      <h2>The key never reaches us.<br />That's the whole design.</h2>
      <div className="steps">
        <article>
          <span>01</span>
          <h3>You paste it in</h3>
          <p>Your browser makes a key, encrypts the secret with it, and sends us the result. AES-256-GCM, through the browser's own Web Crypto. The plaintext never leaves the tab.</p>
        </article>
        <article>
          <span>02</span>
          <h3>You get a link</h3>
          <p>The key is the part after the <span className="accent">#</span>. Browsers never send that part to a server, so we hold ciphertext we cannot read and you hold the only thing that opens it.</p>
        </article>
        <article>
          <span>03</span>
          <h3>They open it once</h3>
          <p>The first reveal decrypts in their browser and deletes our copy in the same moment. After that the link is dead for everybody, you included.</p>
        </article>
      </div>
    </section>
  </div>
}
