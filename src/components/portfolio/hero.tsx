"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import CursorGrid from "./cursor-grid";
import HeroName from "./hero-name";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 md:pt-32 pb-8 px-6 md:px-10 xl:pr-36 overflow-hidden bg-grid"
    >
      <CursorGrid
        className="inset-0"
        cellSize={72}
        color="#bef264"
        radius={170}
        holdTime={220}
        fadeDuration={700}
        maxOpacity={0.52}
        lineWidth={1}
      />

      {/* Status */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 flex items-center justify-between text-sm text-muted-foreground"
      >
        <span className="inline-flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          Open for work
        </span>
        <span>Indonesia, UTC+7</span>
      </motion.div>

      <div className="relative z-10 flex flex-1 flex-col justify-center py-10">
        <HeroName />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-10 grid gap-8 md:mt-14 md:grid-cols-[minmax(0,34rem)_auto] md:items-end md:justify-between"
        >
          <div>
          <a
            href="#candrana"
            data-cursor="hover"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            Founder of Candrana, a startup building self-hosted AI tools
          </a>
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
            I design and ship{" "}
            <span className="font-medium text-foreground">
              systems that make complex work clear
            </span>
            , from operational tools and data products to interfaces that help
            people decide and move. Research, build, ship.
          </p>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium">
            <a
              href="#work"
              data-cursor="hover"
              className="rounded-full bg-accent px-5 py-3 text-accent-foreground transition-transform hover:-translate-y-0.5"
            >
              See the work
            </a>
            <a
              href="#contact"
              data-cursor="hover"
              className="rounded-full border border-border px-5 py-3 transition-colors hover:border-foreground"
            >
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="relative z-10 flex items-end justify-between mt-12"
      >
        <a
          href="#work"
          className="group flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all">
            <ArrowDown size={16} className="animate-bounce" />
          </span>
          Scroll to explore
        </a>
        <div className="font-mono text-[10px] md:text-xs text-muted-foreground text-right xl:hidden">
          <div>(01 / 07)</div>
          <div className="text-accent">Index</div>
        </div>
      </motion.div>

      {/* Decorative blur orbs */}
      <div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, var(--accent), transparent 70%)",
        }}
      />
    </section>
  );
}
