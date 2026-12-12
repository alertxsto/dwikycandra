"use client";

import { useEffect, useRef, useState } from "react";

const products = [
  "Luminary Memory",
  "Luminary Space",
  "Candrana API",
  "JWIS",
  "ZeroCode",
  "KyDev",
];

const type =
  "block font-display font-extrabold uppercase leading-[0.8] tracking-[0.005em] text-[clamp(4.5rem,25vw,10rem)] md:text-[clamp(5rem,15.3vw,21rem)] xl:text-[min(14vw,17rem)] [font-stretch:84%]";

// The resting letters are a dim solid: variable-font outlines show their overlapping contours.
function Name({ fill }: { fill?: boolean }) {
  const tone = fill ? "text-accent" : "text-foreground/[0.16]";
  return (
    <span className="flex flex-col md:flex-row md:gap-[clamp(1.5rem,4.6vw,6rem)]">
      <span className={`${type} ${tone}`}>Dwiky</span>
      <span className={`${type} ${tone}`}>Candra</span>
    </span>
  );
}

// The name is an outline. A lens follows the pointer (or drifts on its own) and fills the letters
// underneath, naming one thing Dwiky has built at a time.
export default function HeroName() {
  const root = useRef<HTMLHeadingElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = 0.64;
    let y = 0.5;
    let tx = x;
    let ty = y;
    let lastPointer = -Infinity;
    let raf = 0;

    const paint = () => {
      el.style.setProperty("--lx", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--ly", `${(y * 100).toFixed(2)}%`);
    };
    paint();
    if (reduce) return;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      tx = Math.min(1.05, Math.max(-0.05, (e.clientX - r.left) / r.width));
      ty = Math.min(1.1, Math.max(-0.1, (e.clientY - r.top) / r.height));
      lastPointer = performance.now();
    };
    const tick = (t: number) => {
      if (t - lastPointer > 2600) {
        tx = 0.5 + 0.4 * Math.sin(t / 2300);
        ty = 0.5 + 0.28 * Math.sin(t / 1700 + 1);
      }
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      paint();
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    const cycle = window.setInterval(() => setIndex((i) => (i + 1) % products.length), 2200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(cycle);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <h1
      ref={root}
      className="name-in relative select-none [--r:clamp(110px,13vw,230px)]"
      style={{ ["--lx" as string]: "64%", ["--ly" as string]: "50%" }}
    >
      <span className="sr-only">Dwiky Candra</span>
      <span aria-hidden className="block">
        <Name />
      </span>
      {/* Filled copy, visible only inside the lens */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 block [-webkit-mask-image:radial-gradient(circle_var(--r)_at_var(--lx)_var(--ly),#000_80%,transparent_100%)] [mask-image:radial-gradient(circle_var(--r)_at_var(--lx)_var(--ly),#000_80%,transparent_100%)]"
      >
        <Name fill />
      </span>
      {/* Lens edge and caption */}
      <span
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/35"
        style={{ left: "var(--lx)", top: "var(--ly)", width: "calc(var(--r) * 1.7)", height: "calc(var(--r) * 1.7)" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -translate-x-1/2 rounded-full border border-accent/50 bg-background/85 px-3 py-1 font-mono text-xs text-accent backdrop-blur-sm"
        style={{ left: "var(--lx)", top: "calc(var(--ly) + var(--r) * 0.95)" }}
      >
        {products[index]}
      </span>
    </h1>
  );
}
