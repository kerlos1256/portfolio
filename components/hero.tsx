import Image from "next/image";

export function Hero() {
  return (
    <section className="hero-wrap" id="top">
      <h1 className="sr-only">
        Kerlos G. — senior full-stack engineer building with Next.js, Node.js
        and AI
      </h1>

      <div className="hero">
        <div className="hero-stage">
          <div className="hero-guides" aria-hidden="true" />

          <div className="hero-name t-display" aria-hidden="true">
            Kerlos
          </div>

          <div className="hero-figure">
            {/* Cutout with the studio-backdrop rim removed and a low-key grade for the dark canvas. */}
            <Image
              src="/portrait-dark.png"
              alt="Kerlos G., arms crossed, in a black shirt"
              fill
              priority
              sizes="(max-width: 639px) 92vw, (max-width: 1099px) 70vw, 600px"
              style={{ objectFit: "contain", objectPosition: "bottom center" }}
            />
          </div>

          <div className="hero-role t-display" aria-hidden="true">
            Full-stack engineer
          </div>
        </div>
      </div>

      <div className="hero-captions">
        <div className="wrap g6">
          <div className="hero-cap t-mono">
            <strong>Senior full-stack architect</strong>
            <span>Next.js · NestJS · PostgreSQL · AI</span>
          </div>
          <div className="hero-cap hero-cap-right t-mono">
            <strong>Cairo, Egypt — GMT+2</strong>
            <span>
              <span className="live-dot" aria-hidden="true" />
              Available for new work
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
