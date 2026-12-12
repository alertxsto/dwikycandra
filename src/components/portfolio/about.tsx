"use client";

import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Certifications from "./certifications";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1600;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setN(to);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 1247,
    suffix: "+",
    label: "Active learners",
    note: "ZeroCode platform",
  },
  {
    value: 16,
    suffix: "+",
    label: "Projects shipped",
    note: "production · real users",
  },
  {
    value: 505,
    suffix: "+",
    label: "Automated tests",
    note: "83% coverage · Luminary Memory",
  },
  {
    value: 4,
    suffix: "",
    label: "Pro certifications",
    note: "IBM × IDCamp × DBS × AWS",
  },
];

const statement: { t: string; hl?: boolean }[] = [
  { t: "I build " },
  { t: "systems that make complex work clearer", hl: true },
  { t: ": products, interfaces, and infrastructure that help people understand, decide, and ship." },
];
const words = statement.flatMap((seg) =>
  seg.t.split(/(?<=\s)|(?=:)/).filter(Boolean).map((w) => ({ w, hl: !!seg.hl })),
);

function Word({ w, hl, i, progress }: { w: string; hl: boolean; i: number; progress: MotionValue<number> }) {
  const n = words.length;
  const opacity = useTransform(progress, [i / n, (i + 1) / n], [0.2, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={hl ? "underline decoration-accent decoration-[0.06em] underline-offset-[0.14em]" : undefined}
    >
      {w}
    </motion.span>
  );
}

// The statement lights up word by word as it scrolls through the viewport.
function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  return (
    <h2
      ref={ref}
      className="font-display font-semibold tracking-[-0.03em] leading-[1.05] text-[clamp(2.25rem,6.4vw,6rem)] max-w-6xl"
    >
      {words.map((x, i) => (
        <Word key={i} {...x} i={i} progress={scrollYProgress} />
      ))}
    </h2>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-40 px-6 md:px-10 border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="text-sm text-muted-foreground">
            About
          </span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <Statement />

        {/* Ledger: one fact per row */}
        <div className="mt-20 md:mt-32 border-t border-border">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="grid grid-cols-[minmax(6.5rem,0.9fr)_2fr] items-baseline gap-x-6 border-b border-border py-6 md:grid-cols-[minmax(0,1fr)_1.2fr_1.4fr] md:py-8"
            >
              <div className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold leading-none tracking-[0.005em] [font-stretch:84%]">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-lg font-semibold md:text-2xl">{s.label}</div>
              <p className="col-start-2 mt-1 text-sm text-muted-foreground md:col-start-auto md:mt-0 md:text-base">
                {s.note}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bio */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-20 mt-20 md:mt-32">
          <div className="md:col-span-1">
            <div className="font-display text-2xl md:text-3xl font-medium leading-tight">
              Systems → products → useful work.
            </div>
          </div>
          <div className="md:col-span-2 space-y-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            <p>
              I&apos;m Dwiky, a systems-minded builder working across product
              interfaces, data, automation, and infrastructure. I care about the
              seams: how a model becomes a workflow, how a dataset becomes a
              decision, and how a tool behaves when the conditions are not
              ideal.
            </p>
            <p>
              My work moves between operational tools, knowledge systems, and
              interfaces for real people. I like software that stays legible
              under pressure: clear states, honest data, useful defaults, and an
              escape hatch when the happy path breaks.
            </p>
            <p>
              I&apos;m also the founder of{" "}
              <a
                href="https://candrana.web.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground font-medium underline decoration-accent decoration-[0.08em] underline-offset-4 hover:text-accent"
              >
                Candrana
              </a>
              , the startup behind Luminary Memory, Luminary Space, and the
              Candrana API.
            </p>
            <p>
              I build and maintain products such as{" "}
              <span className="text-foreground font-medium">
                Luminary Memory
              </span>
              ,{" "}
              <span className="text-foreground font-medium">
                Luminary Space
              </span>
              ,{" "}
              <span className="text-foreground font-medium">Candrana API</span>
              , <span className="text-foreground font-medium">ZeroCode</span>,{" "}
              <span className="text-foreground font-medium">KyDev</span>, and{" "}
              <span className="text-foreground font-medium">Kasir Pintar</span>.
              I also lead{" "}
              <span className="text-foreground font-medium">JWIS</span>, a civic
              operations system that turns fleet, forecast, and field signals
              into a clearer decision loop.
            </p>
          </div>
        </div>

        {/* Certifications & programs */}
        <Certifications />
      </div>
    </section>
  );
}
