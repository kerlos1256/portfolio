import { Fragment } from "react";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

// Verbatim client feedback; [[double brackets]] mark the phrases to emphasise.
// The featured line is an excerpt of a longer review, so it is not repeated below.
const FEATURED =
  "I started giving him increasingly challenging tasks just to test his limits — he delivered every time.";

const QUOTES = [
  "Your [[expertise in TypeScript, React.js, and Next.js]] has been outstanding, and your progress has been impressive. I have truly enjoyed working with you and appreciate your excellent contributions.",
  "Kerlos is a [[very talented programmer]]. I really enjoyed working with him. He [[advanced our project greatly]] and consistently brought strong technical thinking to every challenge.",
  "He worked on the project for over [[a year and a half]]. A dedicated professional who stays committed throughout the full engagement — not just the early stages.",
];

function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/\[\[|\]\]/).map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
      )}
    </>
  );
}

export function Reviews() {
  return (
    <section className="chapter chapter-pad" id="reviews">
      <div className="wrap">
        <SectionHead
          index="04"
          label="Reviews"
          lead="Verified feedback from clients on Upwork."
          title="Client voices"
          count={QUOTES.length + 1}
        />

        <Reveal className="quote-feature g6">
          <span className="quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote>
            <p className="quote-big">{FEATURED}</p>
            <footer className="quote-meta t-mono">
              <span className="num">(01)</span>
              <span className="stars" aria-label="Rated 5 out of 5">
                ★★★★★
              </span>
              <span>Verified client · Upwork</span>
            </footer>
          </blockquote>
        </Reveal>

        <div>
          {QUOTES.map((q, i) => (
            <Reveal key={i} className="quote-row g6">
              <span className="num t-mono">({String(i + 2).padStart(2, "0")})</span>
              <p>
                <Emphasis text={q} />
              </p>
              <div className="quote-src t-mono">
                <span className="stars" aria-label="Rated 5 out of 5">
                  ★★★★★
                </span>
                <span>Upwork client</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
