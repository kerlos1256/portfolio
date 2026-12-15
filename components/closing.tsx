import { GITHUB_URL, SECTIONS, UPWORK_URL } from "./site";

const FIT = [
  "A SaaS MVP taken to production",
  "AI features in an existing TypeScript app",
  "A Node or NestJS backend that has to scale",
  "A slow app made fast",
];

export function Closing() {
  return (
    <footer className="closing" id="contact">
      <div className="wrap">
        <div className="chapter-label closing-label t-mono">
          <span className="num">(06)</span>
          <span>Contact</span>
        </div>

        <p className="closing-word t-display">
          Let&rsquo;s build
        </p>

        <div className="g6 closing-grid">
          <nav className="closing-links" aria-label="Sections">
            <span className="t-mono">Index</span>
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-link">
                {s.label}
              </a>
            ))}
          </nav>
          <div className="closing-links">
            <span className="t-mono">Elsewhere</span>
            <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              Upwork ↗
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="text-link">
              GitHub ↗
            </a>
          </div>

          <div className="closing-invite">
            <p className="t-support">Have a project in mind? I&rsquo;d love to hear about it.</p>
            <div>
              <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="plate">
                <span className="plate-dot" aria-hidden="true" />
                Hire me on Upwork
              </a>
            </div>
            <div className="fit-panel">
              <span className="t-mono">A good fit if you need</span>
              <ul>
                {FIT.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="closing-base t-mono">
          <div className="closing-base-left">
            <span>© {new Date().getFullYear()} Kerlos G.</span>
            <span>Cairo, Egypt</span>
            <span>
              <span className="live-dot" aria-hidden="true" />
              Open to work
            </span>
          </div>
          <a href="#top" className="square-btn" aria-label="Back to top">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
