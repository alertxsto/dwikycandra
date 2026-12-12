"use client";

import { motion } from "framer-motion";

interface Testimonial {
  metric: string;
  metricLabel: string;
  text: string;
  who: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    metric: "95%",
    metricLabel: "test coverage",
    text: "Delivered production-ready code with 95% test coverage. Consistently meets deadlines with clean, maintainable solutions.",
    who: "IDCamp Technical Mentor",
    role: "Generative AI Engineering",
  },
  {
    metric: "65%",
    metricLabel: "load faster",
    text: "Led frontend architecture decisions that reduced load time by 65%. Strong technical leadership and clear communication.",
    who: "Team Lead",
    role: "Career Pods Explorer",
  },
  {
    metric: "2wks",
    metricLabel: "ahead of schedule",
    text: "Exceeded project requirements. Delivered 2 weeks early with comprehensive documentation and 99.5% uptime.",
    who: "Client",
    role: "President FoodConnect",
  },
  {
    metric: "99.5%",
    metricLabel: "uptime post-launch",
    text: "Intuitive UI with flawless mobile responsiveness. Performance optimizations made the app feel instant.",
    who: "Beta Tester",
    role: "Z Studio",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 px-6 md:px-10 border-t border-border"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-12 md:mb-20">
          <span className="text-sm text-muted-foreground">
            Signals
          </span>
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm text-muted-foreground">
            4 selected
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display font-semibold text-[clamp(2rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] max-w-4xl mb-16 md:mb-20"
        >
          Selected signals from work, study, and shipping.
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-4">
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="rounded-3xl bg-card p-8 md:p-10 group hover:bg-accent hover:text-accent-foreground transition-colors duration-300 relative flex flex-col"
              data-cursor="hover"
            >
              {/* Big metric: the visual hook */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="font-display font-extrabold [font-stretch:84%] text-[clamp(3.5rem,8vw,6rem)] leading-none tracking-[0.005em] text-accent group-hover:text-accent-foreground transition-colors">
                  {t.metric}
                </span>
                <span className="text-xs md:text-xs text-muted-foreground group-hover:text-accent-foreground/70 transition-colors pb-2">
                  {t.metricLabel}
                </span>
              </div>

              <blockquote className="text-sm md:text-base text-muted-foreground group-hover:text-accent-foreground/85 leading-relaxed mb-6 flex-1">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <figcaption className="flex items-center gap-3 pt-6 border-t border-border group-hover:border-accent-foreground/20 transition-colors">
                <div className="text-xs text-accent group-hover:text-accent-foreground">
                  {String(i + 1).padStart(2, "0")} / 04
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-sm truncate">
                    {t.who}
                  </div>
                  <div className="text-xs text-muted-foreground group-hover:text-accent-foreground/60 truncate">
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
