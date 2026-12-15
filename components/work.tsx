"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { Project } from "@/lib/projects";
import { Reveal } from "./reveal";
import { SectionHead } from "./section-head";

function splitTitle(title: string) {
  const [name, ...rest] = title.split(" — ");
  return { name, sub: rest.join(" — ") };
}

function host(url?: string) {
  if (!url) return "localhost";
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

const noopSubscribe = () => () => {};

export function Work({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<number | null>(null);
  // The case sheet is portalled to <body>, which only exists on the client.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );

  if (projects.length === 0) return null;

  return (
    <section className="chapter chapter-pad" id="work">
      <div className="wrap">
        <SectionHead
          index="02"
          label="Selected work"
          lead="Products I designed, built and shipped end to end."
          title="Selected work"
          count={projects.length}
        />

        {projects.map((project, i) => (
          <Exhibit
            key={project.title}
            project={project}
            index={i}
            variant={i % 2 === 0 ? "wide" : "offset"}
            onOpen={() => setOpen(i)}
          />
        ))}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open !== null && (
              <CaseSheet
                project={projects[open]}
                index={open}
                onClose={() => setOpen(null)}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}

function Exhibit({
  project,
  index,
  variant,
  onOpen,
}: {
  project: Project;
  index: number;
  variant: "wide" | "offset";
  onOpen: () => void;
}) {
  const { name, sub } = splitTitle(project.title);
  const images = project.images?.filter(Boolean) ?? [];
  const num = String(index + 1).padStart(2, "0");

  const stage = (
    <Reveal className="stage-slot">
      <button
        type="button"
        className="stage"
        onClick={onOpen}
        aria-label={`View ${name} screenshots and build notes`}
      >
        <span className="stage-chip stage-chip-tl t-mono">
          ({num}) {project.impact ?? name}
        </span>
        {images.length > 0 && (
          <span className="stage-chip stage-chip-br t-mono">
            {images.length} {images.length === 1 ? "screen" : "screens"} — view
          </span>
        )}
        <span className="stage-window">
          <span className="stage-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>{host(project.url)}</span>
          </span>
          <span className="stage-shot">
            {images[0] && (
              <Image
                src={images[0]}
                alt=""
                fill
                sizes={
                  variant === "wide"
                    ? "(max-width: 1023px) 90vw, 1060px"
                    : "(max-width: 1023px) 90vw, 780px"
                }
                style={{ objectFit: "cover", objectPosition: "top" }}
              />
            )}
          </span>
        </span>
      </button>
    </Reveal>
  );

  const title = (
    <div className="exhibit-title">
      <h3 className="exhibit-name">{name}</h3>
      {sub && <p className="exhibit-sub">{sub}</p>}
    </div>
  );

  const actions = <ExhibitActions project={project} />;

  const desc = (
    <div className="exhibit-desc">
      <p className="t-body">{project.description}</p>
      <div className="tags">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <button
        type="button"
        className="read-more text-link t-mono"
        onClick={onOpen}
      >
        Read the build notes →
      </button>
    </div>
  );

  const indexLabel = (
    <div className="exhibit-index t-mono">
      <span className="num">({num})</span>
      <span>{project.year}</span>
    </div>
  );

  if (variant === "wide") {
    return (
      <article className="exhibit exhibit-wide g6">
        {stage}
        {indexLabel}
        {title}
        {desc}
        {actions}
      </article>
    );
  }

  return (
    <article className="exhibit exhibit-offset g6">
      {stage}
      <Reveal className="exhibit-info" delay={0.1}>
        {indexLabel}
        {title}
        {desc}
        {actions}
      </Reveal>
    </article>
  );
}

function ExhibitActions({ project }: { project: Project }) {
  return (
    <div className="exhibit-actions">
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="plate"
        >
          <span className="plate-dot" aria-hidden="true" />
          Live site{" "}
          <span className="plate-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="plate plate-ghost"
        >
          <span className="plate-dot" aria-hidden="true" />
          Source code{" "}
          <span className="plate-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      )}
    </div>
  );
}

function CaseSheet({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: number;
  onClose: () => void;
}) {
  const images = project.images?.filter(Boolean) ?? [];
  const [shot, setShot] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { name, sub } = splitTitle(project.title);
  const num = String(index + 1).padStart(2, "0");

  const step = useCallback(
    (delta: number) =>
      setShot((s) => (s + delta + images.length) % images.length),
    [images.length],
  );

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && images.length > 1) step(1);
      if (e.key === "ArrowLeft" && images.length > 1) step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, [onClose, step, images.length]);

  return (
    <motion.div
      className="sheet-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        initial={{ y: 32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 24, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sheet-head t-mono">
          <span>
            ({num}) Build notes — {name}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="square-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="sheet-body">
          {images.length > 0 && (
            <>
              <div className="sheet-media">
                <Image
                  key={images[shot]}
                  src={images[shot]}
                  alt={`${name} screenshot ${shot + 1} of ${images.length}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 980px"
                  style={{ objectFit: "contain" }}
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="square-btn sheet-nav sheet-prev"
                      onClick={() => step(-1)}
                      aria-label="Previous screenshot"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="square-btn sheet-nav sheet-next"
                      onClick={() => step(1)}
                      aria-label="Next screenshot"
                    >
                      →
                    </button>
                  </>
                )}
              </div>
              {images.length > 1 && (
                <div className="sheet-thumbs">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className="sheet-thumb"
                      aria-current={i === shot ? "true" : undefined}
                      aria-label={`Show screenshot ${i + 1}`}
                      onClick={() => setShot(i)}
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="96px"
                        style={{ objectFit: "cover", objectPosition: "top" }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}

          <div className="sheet-content g6">
            <div className="exhibit-title">
              <h3 className="exhibit-name" id="sheet-title">
                {name}
              </h3>
              {sub && <p className="exhibit-sub">{sub}</p>}
            </div>
            <div className="sheet-text">
              <p className="t-body">{project.details ?? project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <ExhibitActions project={project} />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
