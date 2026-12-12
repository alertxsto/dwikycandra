"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    name: "Luminary Memory",
    status: "Open source",
    text: "Long-term memory for AI agents, self-hosted. Native plugins for Hermes, OpenCode, pi, and omp.",
    label: "View on GitHub",
    href: "https://github.com/alertxsto/luminary-memory",
  },
  {
    name: "Luminary Space",
    status: "Private beta",
    text: "A college workbench that keeps lecture PDFs, page-cited AI answers, notes, flashcards, and code labs in one place. Built for students in Indonesia.",
    label: "See the product",
    href: "https://candrana.web.id/#space",
  },
  {
    name: "Candrana API",
    status: "Invite only",
    text: "One OpenAI-compatible endpoint for many models, with prices in rupiah and every request open to check.",
    label: "See the product",
    href: "https://candrana.web.id/#api",
  },
];

// The startup, given its own band: full-bleed lime so it cannot be missed.
export default function Candrana({ memoryVersion }: { memoryVersion?: string }) {
  return (
    <section
      id="candrana"
      className="relative overflow-hidden bg-accent px-6 py-20 text-accent-foreground md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4 text-base font-medium md:text-lg">
          <span>Founded by Dwiky Candra</span>
          <a
            href="https://candrana.web.id"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="hover"
            className="inline-flex items-center gap-2 rounded-full bg-accent-foreground px-5 py-2.5 text-sm text-accent transition-transform hover:-translate-y-0.5"
          >
            candrana.web.id
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 font-display text-[clamp(3.5rem,17vw,19rem)] font-extrabold uppercase leading-[0.8] tracking-[0.005em] [font-stretch:84%] md:mt-14"
        >
          Candrana
        </motion.h2>

        <p className="mt-10 max-w-2xl text-xl font-medium leading-snug md:mt-14 md:text-3xl">
          The startup I founded. It makes self-hosted software for working with
          AI: a memory layer for agents, a study workspace for students, and one
          API for many models.
        </p>

        <div className="mt-14 grid border-t border-accent-foreground/30 md:mt-20 md:grid-cols-3">
          {products.map((p, i) => (
            <div
              key={p.name}
              className={`flex flex-col gap-4 py-8 md:py-10 ${
                i > 0 ? "md:border-l md:border-accent-foreground/30 md:pl-8" : ""
              } ${i < products.length - 1 ? "md:pr-8" : ""} ${
                i > 0 ? "border-t border-accent-foreground/30 md:border-t-0" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">
                  {p.name}
                </h3>
                <span className="shrink-0 rounded-full border border-accent-foreground/40 px-3 py-1 text-xs font-medium">
                  {p.name === "Luminary Memory" && memoryVersion
                    ? `v${memoryVersion}`
                    : p.status}
                </span>
              </div>
              <p className="flex-1 text-base leading-relaxed text-accent-foreground/80">
                {p.text}
              </p>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="hover"
                className="group/link inline-flex items-center gap-1.5 self-start text-base font-semibold underline decoration-accent-foreground/40 underline-offset-4 hover:decoration-accent-foreground"
              >
                {p.label}
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover/link:rotate-45"
                  aria-hidden="true"
                />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
