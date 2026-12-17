import type { ReactNode } from "react";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

const INK = "currentColor";
const SIGNAL = "var(--dot)";

function Registration() {
  const cross = (x: number, y: number) => (
    <g key={`${x}-${y}`} stroke={INK} strokeOpacity="0.45" strokeWidth="1">
      <path d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} />
    </g>
  );
  return (
    <>
      <rect x="6" y="6" width="220" height="259" fill="#0a0a0a" stroke={INK} strokeOpacity="0.12" />
      {[cross(6, 6), cross(226, 6), cross(6, 265), cross(226, 265)]}
    </>
  );
}

/** A product screen being assembled: frame, hero, content blocks, cursor. */
function BuildArt() {
  return (
    <svg viewBox="0 0 232 271" fill="none" aria-hidden="true">
      <Registration />
      <rect x="30" y="66" width="172" height="146" stroke={INK} strokeOpacity="0.8" />
      <path d="M30 84h172" stroke={INK} strokeOpacity="0.5" />
      <circle cx="39" cy="75" r="2" fill={INK} fillOpacity="0.5" />
      <circle cx="47" cy="75" r="2" fill={INK} fillOpacity="0.5" />
      <circle cx="55" cy="75" r="2" fill={INK} fillOpacity="0.5" />
      <rect x="42" y="96" width="84" height="9" fill={INK} />
      <rect x="42" y="110" width="62" height="5" fill={INK} fillOpacity="0.3" />
      <rect x="42" y="122" width="38" height="12" fill={INK} />
      <circle cx="48" cy="128" r="2.5" fill={SIGNAL} />
      <rect x="140" y="96" width="50" height="38" stroke={INK} strokeOpacity="0.5" strokeDasharray="3 3" />
      <rect x="42" y="148" width="44" height="52" stroke={INK} strokeOpacity="0.6" />
      <rect x="94" y="148" width="44" height="52" stroke={INK} strokeOpacity="0.6" />
      <rect x="146" y="148" width="44" height="52" stroke={INK} strokeOpacity="0.6" />
      <path d="M160 176l14 34 5-13 13-5z" fill="var(--canvas)" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

/** Traffic fanning out from one entry point to replicas and a shared store. */
function ScaleArt() {
  return (
    <svg viewBox="0 0 232 271" fill="none" aria-hidden="true">
      <Registration />
      <rect x="88" y="52" width="56" height="26" fill={INK} />
      <circle cx="98" cy="65" r="2.5" fill={SIGNAL} />
      <path d="M106 65h28" stroke="var(--canvas)" strokeOpacity="0.7" />
      <path d="M116 78v18M116 96H60v18M116 96v18M116 96h56v18" stroke={INK} strokeOpacity="0.6" />
      {[34, 90, 146].map((x) => (
        <g key={x}>
          <rect x={x} y="114" width="52" height="40" stroke={INK} strokeOpacity="0.8" />
          <path d={`M${x + 8} ${126}h36M${x + 8} ${134}h24M${x + 8} ${142}h30`} stroke={INK} strokeOpacity="0.35" />
        </g>
      ))}
      <path d="M60 154v20h112v-20M116 174v14" stroke={INK} strokeOpacity="0.6" />
      <ellipse cx="116" cy="194" rx="34" ry="8" stroke={INK} strokeOpacity="0.8" />
      <path d="M82 194v30c0 4.4 15.2 8 34 8s34-3.6 34-8v-30" stroke={INK} strokeOpacity="0.8" />
      <path d="M82 209c0 4.4 15.2 8 34 8s34-3.6 34-8" stroke={INK} strokeOpacity="0.35" />
    </svg>
  );
}

/** A question going in and a streamed, grounded answer coming back. */
function IntegrateArt() {
  return (
    <svg viewBox="0 0 232 271" fill="none" aria-hidden="true">
      <Registration />
      <rect x="86" y="56" width="116" height="36" stroke={INK} strokeOpacity="0.8" />
      <path d="M98 70h80M98 79h52" stroke={INK} strokeOpacity="0.4" />
      <rect x="30" y="108" width="140" height="74" fill={INK} />
      <path d="M44 126h104M44 137h112M44 148h86" stroke="var(--canvas)" strokeOpacity="0.55" />
      <rect x="44" y="160" width="7" height="12" fill={SIGNAL} />
      <path
        d="M186 128c1.6 7.4 5.6 11.4 13 13-7.4 1.6-11.4 5.6-13 13-1.6-7.4-5.6-11.4-13-13 7.4-1.6 11.4-5.6 13-13z"
        stroke={INK}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <rect x="30" y="198" width="172" height="26" stroke={INK} strokeOpacity="0.5" />
      <path d="M40 211h70" stroke={INK} strokeOpacity="0.3" />
      <rect x="180" y="203" width="16" height="16" fill={INK} />
    </svg>
  );
}

/** Response times stepping down run after run. */
function OptimizeArt() {
  const bars = [128, 104, 84, 62, 44, 30];
  return (
    <svg viewBox="0 0 232 271" fill="none" aria-hidden="true">
      <Registration />
      <path d="M30 220h172M30 56v164" stroke={INK} strokeOpacity="0.6" />
      {[90, 124, 158, 192].map((y) => (
        <path key={y} d={`M30 ${y}h172`} stroke={INK} strokeOpacity="0.1" />
      ))}
      {bars.map((h, i) => {
        const x = 42 + i * 26;
        const last = i === bars.length - 1;
        return (
          <rect
            key={x}
            x={x}
            y={220 - h}
            width="16"
            height={h}
            fill={last ? INK : "none"}
            stroke={INK}
            strokeOpacity={last ? 1 : 0.55}
          />
        );
      })}
      <path d="M50 88L180 184" stroke={INK} strokeDasharray="3 4" strokeOpacity="0.6" />
      <circle cx="180" cy="178" r="3.5" fill={SIGNAL} />
    </svg>
  );
}

const SERVICES: { title: string; text: string; tags: string[]; art: ReactNode }[] = [
  {
    title: "Build",
    text: "Production front ends in Next.js and React, backed by typed APIs, turning complex requirements into clean code that holds up long after delivery.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux / Zustand"],
    art: <BuildArt />,
  },
  {
    title: "Scale",
    text: "NestJS or Node backend struggling? I architect systems and data models designed to handle real user growth.",
    tags: ["Node.js", "NestJS", "PostgreSQL", "MongoDB", "GraphQL", "WebSockets"],
    art: <ScaleArt />,
  },
  {
    title: "Integrate",
    text: "Adding LLMs and AI features to your existing TypeScript stack, cleanly and reliably. The assistant in the corner of this page is one of them.",
    tags: ["LLM / AI apps", "AI chatbots", "Anthropic SDK", "Twilio API", "REST / GraphQL APIs"],
    art: <IntegrateArt />,
  },
  {
    title: "Optimize",
    text: "Slow MVP? I optimize load times and database queries until your app is fast under real load, then automate how it ships.",
    tags: ["AWS", "Docker", "Kubernetes", "CI/CD", "Vercel"],
    art: <OptimizeArt />,
  },
];

// Fixed-price listings on Upwork's Project Catalog. Prices are each listing's starting tier.
const PACKAGES: {
  kicker: string;
  title: string;
  text: string;
  price: string;
  unit?: string;
  term: string;
  url: string;
}[] = [
  {
    kicker: "Security review",
    title: "Security review for your AI-built app",
    text: "For apps built with Lovable, Bolt, Cursor or Supabase. Find out what's exposed before your users do.",
    price: "$400",
    term: "3-day delivery",
    url: "https://www.upwork.com/services/product/development-it-a-security-review-of-your-ai-built-lovable-bolt-cursor-or-supabase-app-2133386471946276851",
  },
  {
    kicker: "Fix and finish",
    title: "Fix and finish your AI-built app",
    text: "Bugs fixed, half-built features finished, and code you can keep building on.",
    price: "$400",
    term: "5-day delivery",
    url: "https://www.upwork.com/services/product/development-it-your-ai-built-lovable-bolt-or-cursor-app-debugged-fixed-and-finished-2133388035107432060",
  },
  {
    kicker: "Launch",
    title: "Launch your Next.js and Supabase app",
    text: "A production deploy with domain, SSL, backups and alerts set up properly.",
    price: "$350",
    term: "3-day delivery",
    url: "https://www.upwork.com/services/product/development-it-your-next-js-and-supabase-app-deployed-to-production-and-ready-to-launch-2133391130024310298",
  },
  {
    kicker: "Consultation",
    title: "Talk it through on a call",
    text: "A 30 or 60 minute video call on security, what to fix first or how to scale, with written notes after.",
    price: "$40",
    unit: "/ 30 min",
    term: "Video call",
    url: "https://www.upwork.com/services/consultation/development-it-kerlos-2035920761942672838",
  },
];

function Packages() {
  return (
    <div id="packages" className="pkg">
      <div className="g6 ruled pkg-head">
        <div className="chapter-label chapter-label-side t-mono">
          <span className="num">(—)</span>
          <span>Fixed-price packages</span>
          <span className="num">Booked on Upwork</span>
        </div>
        <Reveal className="pkg-intro">
          <h3 className="cap-title">Prefer a fixed price?</h3>
          <p className="t-support">
            Four packages with a set scope, price and delivery time. Book one directly on Upwork, where payment is
            protected for both of us.
          </p>
        </Reveal>
      </div>

      <div className="pkg-grid">
        {PACKAGES.map((p, i) => (
          <Reveal key={p.url} className="pkg-slot" delay={i * 0.06}>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="pkg-card">
              <span className="pkg-kicker t-mono">
                {i === 0 && <span className="tag-dot" aria-hidden="true" />}
                {p.kicker}
              </span>
              <span className="pkg-title">{p.title}</span>
              <span className="pkg-text t-support">{p.text}</span>
              <span className="pkg-meta">
                <span className="pkg-price">
                  <span className="pkg-from t-mono">From</span>
                  {p.price}
                  {p.unit && <span className="pkg-unit t-mono">{p.unit}</span>}
                </span>
                <span className="pkg-term t-mono">{p.term}</span>
              </span>
              <span className="pkg-cta t-mono">
                View on Upwork <span aria-hidden="true">↗</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section className="chapter chapter-pad" id="services">
      <div className="wrap">
        <SectionHead
          index="03"
          label="Services"
          lead="Where I usually come in, and the tools I bring."
          title="What I do"
        />

        <div>
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} as="article" className="cap-row g6">
              <div className="cap-visual">
                {s.art}
                <span className="t-mono">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="cap-main">
                <h3 className="cap-title">{s.title}</h3>
                <p className="t-support">{s.text}</p>
              </div>
              <div className="cap-includes">
                <span className="t-mono">Includes</span>
                <div className="tags">
                  {s.tags.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Packages />
      </div>
    </section>
  );
}
