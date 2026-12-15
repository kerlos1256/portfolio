"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "article";
}

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (!observer) {
    document.documentElement.classList.add("reveal-ready");
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
  }
  return observer;
}

// Content is visible in the server HTML. Only when JS runs (html.js) and the
// visitor allows motion does CSS hide it until it scrolls into view.
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const style = delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined;

  return (
    <Tag ref={ref as never} className={className ? `reveal ${className}` : "reveal"} style={style}>
      {children}
    </Tag>
  );
}
