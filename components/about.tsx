import { Reveal } from "./reveal";
import { UPWORK_URL } from "./site";

const PROOF = [
  { value: "100%", label: "Job success score", lead: true },
  { value: "5.0", label: "Average client rating" },
  { value: "5+", label: "Years in production" },
  { value: "Top Rated Plus", label: "Upwork status", small: true },
];

export function About() {
  return (
    <section className="chapter" id="about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="g6 ruled about-row">
          <div className="chapter-label chapter-label-side t-mono">
            <span className="num">(01)</span>
            <span id="about-title">About</span>
            <span className="num chapter-label-gap">EN — Fluent</span>
            <span className="num">AR — Native</span>
          </div>
          <Reveal className="about-copy">
            <p className="t-intro">
              I build high-performance, scalable applications that hold up under real pressure — from FinTech
              APIs to AI-integrated SaaS platforms — and turn complex requirements into clean production code.
            </p>
            <div className="about-actions">
              <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="plate">
                <span className="plate-dot" aria-hidden="true" />
                Hire me on Upwork
              </a>
              <a href="#work" className="plate plate-ghost">
                <span className="plate-dot" aria-hidden="true" />
                See selected work
              </a>
            </div>
          </Reveal>
        </div>

        <div className="g6 ruled proof-row">
          <div className="chapter-label chapter-label-side t-mono">
            <span className="num">(—)</span>
            <span>Track record</span>
            <span className="num">Verified on Upwork</span>
          </div>
          {PROOF.map((p, i) => (
            <Reveal key={p.label} className="proof-slot" delay={i * 0.06}>
              <div data-lead={p.lead ? "true" : undefined} className="proof-cell">
                <span className={`proof-num${p.small ? " proof-num-sm" : ""}`}>{p.value}</span>
                <span className="proof-label t-mono">
                  {p.lead && <span className="tag-dot" aria-hidden="true" />}
                  {p.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
