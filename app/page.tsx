const features = [
  {
    title: "Live discovery map",
    body: "A futuristic map-first interface for events, drops, pop-ups, offers, and creator signals. Built around geolocation, time windows, and visual browsing."
  },
  {
    title: "Creator publishing flow",
    body: "Creators can publish event drops with category, timing, location, image URLs, descriptions, and profile identity in the private production build."
  },
  {
    title: "Moderation layer",
    body: "Built with report handling, validation, identity checks, persistence, and admin review boundaries in mind."
  }
];

const stack = [
  "Next.js App Router",
  "React",
  "PostgreSQL",
  "Prisma",
  "Firebase Auth",
  "Firebase Admin",
  "MapLibre GL",
  "Zod",
  "Vercel-ready"
];

export default function Home() {
  return (
    <main className="main">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="AION Drops Events">
          <span className="brand-mark">A</span>
          <span>AION DROPS</span>
        </a>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#architecture">Architecture</a>
          <a href="#stack">Stack</a>
          <a href="./docs/PRODUCT_BRIEF.md">Brief</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div>
          <div className="kicker">AION Drops Events</div>
          <h1>
            Live events. <span>Mapped like signals.</span>
          </h1>
          <p>
            AION Drops Events is a location discovery platform for creators, pop-ups, local offers, live drops, and city activity. It turns nearby activity into a visual signal layer: fast to browse, simple to publish, and built for time-sensitive discovery.
          </p>
          <div className="cta-row">
            <a className="btn" href="#architecture">View architecture</a>
            <a className="btn secondary" href="./docs/SHOWCASE_GUIDE.md">Presentation notes</a>
          </div>
        </div>

        <div className="map-card" aria-label="Futuristic map preview mockup">
          <div className="orbit" />
          <div className="orbit two" />
          <span className="pin" />
          <span className="pin" />
          <span className="pin" />
          <span className="pin" />
          <div className="float-panel">
            <strong>Signal feed:</strong> 42 active drops · 8 ending soon · creator mode online · moderation shield enabled
          </div>
        </div>
      </section>

      <section className="sections">
        <h2 id="features" className="section-title">Product capabilities</h2>
        <div className="grid">
          {features.map((feature) => (
            <article className="card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </article>
          ))}
        </div>

        <h2 id="architecture" className="section-title">Production architecture</h2>
        <div className="card">
          <p>
            The product is built around a clear boundary between public discovery, creator publishing, and protected moderation/admin workflows.
          </p>
          <pre className="diagram">{`Browser / Creator Dashboard
        ↓
Next.js App Router UI
        ↓
Route Handlers: public pins, creator APIs, admin moderation
        ↓
Firebase Admin token verification + Zod validation
        ↓
Prisma ORM
        ↓
PostgreSQL database
        ↓
MapLibre-powered public discovery experience`}</pre>
        </div>

        <h2 id="stack" className="section-title">Technical stack</h2>
        <div className="stack">
          {stack.map((item) => (
            <span className="tag" key={item}>{item}</span>
          ))}
        </div>

        <h2 className="section-title">Repository boundary</h2>
        <div className="grid">
          <article className="card">
            <h3>Production system</h3>
            <p>Application logic, protected APIs, database schema, identity verification, migrations, and deployment configuration.</p>
          </article>
          <article className="card">
            <h3>Presentation layer</h3>
            <p>Product story, architecture notes, preview UI, screenshots, demo link, and public presentation material.</p>
          </article>
          <article className="card">
            <h3>Never committed</h3>
            <p>Secrets, database URLs, API keys, service account values, private admin credentials, database dumps, and real user data.</p>
          </article>
        </div>
      </section>

      <footer className="footer">
        AION Drops Events · Map-first live discovery platform
      </footer>
    </main>
  );
}
