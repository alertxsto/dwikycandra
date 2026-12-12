"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { CSSProperties } from "react";

const sections = [
  { id: "hero", num: "01", label: "Index" },
  { id: "about", num: "02", label: "About" },
  { id: "candrana", num: "03", label: "Candrana" },
  { id: "work", num: "04", label: "Work" },
  { id: "skills", num: "05", label: "Skills" },
  { id: "activity", num: "06", label: "Activity" },
  { id: "contact", num: "07", label: "Contact" },
];

const TICKS = 100;

// A vertical scroll ruler: ticks for page progress, a live percent marker,
// a notch for every section, and the current/next section names.
export default function SideRail() {
  const [active, setActive] = useState(0);
  const [notches, setNotches] = useState<number[]>([]);
  const markerRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;

    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setNotches(
        sections.map((s) => {
          const el = document.getElementById(s.id);
          const top = el ? el.getBoundingClientRect().top + window.scrollY : 0;
          return Math.min(1, Math.max(0, top / max));
        }),
      );
    };

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (markerRef.current) markerRef.current.style.top = `${p * 100}%`;
      if (readoutRef.current) {
        readoutRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, "0")}%`;
      }
      const probe = window.scrollY + window.innerHeight * 0.4;
      let current = 0;
      sections.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= probe) current = i;
      });
      setActive((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    update();
    // Sections change height while images and fonts load, so re-measure then.
    const settle = window.setTimeout(measure, 1500);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("load", measure);
    };
  }, []);

  const current = sections[active];
  const onLime = current.id === "candrana";
  const upcoming = sections.slice(active + 1, active + 4);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="pointer-events-none fixed inset-y-0 right-0 z-40 hidden w-[132px] xl:block"
      aria-label="Section navigation"
      // Over the lime Candrana band the light ruler would vanish: swap to dark ink.
      style={
        onLime
          ? ({
              "--accent": "oklch(0.2 0.02 130)",
              "--foreground": "oklch(0.2 0.02 130)",
              "--muted-foreground": "oklch(0.3 0.03 130 / 0.8)",
              "--border": "oklch(0.2 0.02 130 / 0.25)",
            } as CSSProperties)
          : undefined
      }
    >
      {/* Current section */}
      <div className="absolute right-6 top-24 text-right font-mono uppercase">
        <div className="text-[10px] tracking-[0.25em] text-muted-foreground">
          {current.num} / {String(sections.length).padStart(2, "0")}
        </div>
        <div className="mt-1 text-sm font-semibold tracking-[0.18em] text-accent">
          {current.label}
        </div>
      </div>

      {/* Ruler */}
      <div className="absolute bottom-[250px] top-[168px] right-6 w-16">
        {Array.from({ length: TICKS + 1 }, (_, i) => {
          const major = i % 10 === 0;
          const mid = i % 5 === 0;
          return (
            <span
              key={i}
              className={`absolute right-0 h-px ${
                major ? "w-4 bg-foreground/45" : mid ? "w-3 bg-foreground/30" : "w-1.5 bg-foreground/15"
              }`}
              style={{ top: `${i}%` }}
            />
          );
        })}

        {/* One notch per section */}
        {sections.map((s, i) => {
          const on = i === active;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              data-cursor="hover"
              aria-label={`Go to ${s.label}`}
              className="pointer-events-auto group absolute right-0 flex -translate-y-1/2 items-center gap-2"
              style={{ top: `${(notches[i] ?? i / (sections.length - 1)) * 100}%` }}
            >
              <span
                className={`font-mono text-[10px] tabular-nums transition-colors ${
                  on ? "text-accent" : "text-muted-foreground group-hover:text-foreground"
                }`}
              >
                {s.num}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  on ? "w-8 bg-accent" : "w-5 bg-foreground/60 group-hover:w-7 group-hover:bg-foreground"
                }`}
              />
            </a>
          );
        })}

        {/* Live position marker */}
        <div
          ref={markerRef}
          className="absolute right-0 -translate-y-1/2"
          style={{ top: "0%" }}
        >
          <span
            ref={readoutRef}
            className="absolute -top-4 right-0 font-mono text-[10px] tabular-nums tracking-widest text-accent"
          >
            000%
          </span>
          <span className="block h-px w-10 bg-accent shadow-[0_0_10px_var(--accent)]" />
        </div>
      </div>

      {/* Next sections */}
      <nav className="absolute bottom-28 right-6 flex flex-col items-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em]">
        {upcoming.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-cursor="hover"
            className="pointer-events-auto text-muted-foreground transition-colors hover:text-accent"
          >
            {s.label}
          </a>
        ))}
        {upcoming.length === 0 && (
          <a
            href="#hero"
            data-cursor="hover"
            className="pointer-events-auto text-muted-foreground transition-colors hover:text-accent"
          >
            Back to top
          </a>
        )}
      </nav>
    </motion.aside>
  );
}
