"use client";

import { useEffect, useState } from "react";
import { SECTIONS, UPWORK_URL } from "./site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The section crossing the upper third of the viewport is the current one.
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) setActive(id);
          else setActive((current) => (current === id ? null : current));
        }
      },
      { rootMargin: "-30% 0px -65% 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav" data-scrolled={scrolled}>
      <div className="wrap g6 nav-row">
        <a href="#top" className="nav-id" aria-label="Kerlos G., back to top">
          <span className="nav-mark" aria-hidden="true">K</span>
          Kerlos G.
        </a>
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="nav-link"
            aria-current={active === s.id ? "true" : undefined}
          >
            <span className="nav-link-mark" aria-hidden="true" />
            {s.label}
          </a>
        ))}
        <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="plate nav-cta">
          <span className="plate-dot" aria-hidden="true" />
          Hire me
        </a>
      </div>
    </header>
  );
}
