import { Reveal } from "./reveal";
import { UPWORK_URL } from "./site";

const FAQ = [
  {
    q: "Are you available for new projects?",
    a: "Yes. I'm open to new projects and long-term engagements. The quickest way to start is a message on Upwork.",
  },
  {
    q: "How do we work together?",
    a: "Through Upwork, so contracts, milestones and payments are protected on both sides. I work with your team, not just for it, and keep communication clear throughout.",
  },
  {
    q: "Can you join an existing codebase?",
    a: "Yes. One of my engagements ran for more than a year and a half inside a client's product, and most AI and performance work starts from code that already exists.",
  },
  {
    q: "Which time zone are you in?",
    a: "Cairo, Egypt (GMT+2, GMT+3 in summer). That means full overlap with European working hours and shared mornings with the US East Coast.",
  },
  {
    q: "What languages do you speak?",
    a: "English (fluent) and Arabic (native).",
  },
  {
    q: "Can I ask something before reaching out?",
    a: "Yes. The AI assistant in the corner of this page knows my skills, experience and availability, and answers right away.",
  },
];

export function Faq() {
  return (
    <section className="chapter chapter-pad" id="faq">
      <div className="wrap">
        <div className="g6 ruled faq-row">
          <div className="faq-side">
            <div className="chapter-label t-mono">
              <span className="num">(05)</span>
              <span>Questions</span>
            </div>
            <Reveal>
              <h2 className="t-section">FAQ</h2>
            </Reveal>
            <p className="t-body">
              Something else on your mind? Ask the assistant in the corner, or{" "}
              <a className="text-link" href={UPWORK_URL} target="_blank" rel="noopener noreferrer">
                message me on Upwork
              </a>
              .
            </p>
          </div>
          <Reveal className="faq-list">
            {FAQ.map((item) => (
              <details key={item.q} className="faq-item">
                <summary className="t-support">
                  {item.q}
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p className="faq-answer t-body">{item.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
