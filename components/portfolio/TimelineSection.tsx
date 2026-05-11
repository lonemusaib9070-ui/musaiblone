"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/tmk/reveal";

type TimelineItem = {
  year: number;
  badge: "Learning" | "Projects" | "Career" | "Impact";
  title: string;
  points: string[];
  tech: string[];
};

const items: TimelineItem[] = [
  {
    year: 2020,
    badge: "Learning",
    title: "Foundation & web fundamentals",
    points: ["HTML/CSS/JS mastery", "First freelance landing pages", "Git + deployment basics"],
    tech: ["HTML", "CSS", "JavaScript", "Git"],
  },
  {
    year: 2021,
    badge: "Projects",
    title: "UI/UX + responsive systems",
    points: ["Mobile-first components", "Design systems & accessibility", "Faster builds with reusable layouts"],
    tech: ["Tailwind CSS", "Figma", "Accessibility"],
  },
  {
    year: 2022,
    badge: "Projects",
    title: "Full-stack shift",
    points: ["APIs + auth flows", "Database-backed apps", "Better performance & caching"],
    tech: ["Node.js", "REST", "SQL/NoSQL"],
  },
  {
    year: 2023,
    badge: "Career",
    title: "Production workflows",
    points: ["CI-friendly builds", "Error handling & observability", "SEO + analytics"],
    tech: ["Next.js", "TypeScript", "SEO"],
  },
  {
    year: 2024,
    badge: "Impact",
    title: "SEO + conversions for local businesses",
    points: ["Geo-SEO for Kashmir searches", "Speed optimizations (Core Web Vitals)", "Better lead capture"],
    tech: ["Schema", "Lighthouse", "GA4"],
  },
  {
    year: 2025,
    badge: "Impact",
    title: "Modern animations & premium UI",
    points: ["Scroll-triggered motion", "Micro-interactions", "Componentized portfolios and landing pages"],
    tech: ["Framer Motion", "Tailwind", "Next.js App Router"],
  },
  {
    year: 2026,
    badge: "Impact",
    title: "Refined delivery & scalability",
    points: ["Reusable templates for faster launches", "Better DX + maintainability", "Security headers & best practices"],
    tech: ["Security", "Performance", "DX"],
  },
];

const badgeStyles: Record<TimelineItem["badge"], string> = {
  Learning: "bg-[rgba(74,222,128,0.12)] text-[#4ADE80] ring-[rgba(74,222,128,0.22)]",
  Projects: "bg-[rgba(34,197,94,0.12)] text-[#22C55E] ring-[rgba(34,197,94,0.22)]",
  Career: "bg-[rgba(245,245,245,0.08)] text-white/85 ring-white/15",
  Impact: "bg-[rgba(22,163,74,0.14)] text-[#4ADE80] ring-[rgba(34,197,94,0.22)]",
};

export function TimelineSection() {
  return (
    <section id="timeline" className="py-16">
      <div className="container">
        <Reveal className="mb-10">
          <h2 className="font-accent text-3xl font-semibold tracking-tight text-white md:text-4xl">
            <span className="tmk-underline">Work Timeline (2020–2026)</span>
          </h2>
          <p className="mt-5 max-w-2xl font-body text-base text-white/75">
            A quick, scroll-friendly view of how I grew from fundamentals to
            production-ready delivery for Kashmir-based businesses.
          </p>
        </Reveal>

        <div className="relative grid gap-6 md:grid-cols-[1fr_1.1fr]">
          <div className="tmk-card rounded-3xl p-6">
            <div className="font-body text-sm font-semibold text-white">
              Hover to expand details
            </div>
            <p className="mt-2 font-body text-sm text-white/70">
              On mobile, tap a card to focus and scroll.
            </p>
            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="font-display text-2xl font-semibold text-[#4ADE80]">
                Serving Kashmir
              </div>
              <p className="mt-2 font-body text-sm text-white/70">
                Built with geo-SEO in mind: Kashmir, Srinagar, and Anantnag.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_circle_at_80%_10%,rgba(34,197,94,0.18),transparent_55%)]" />

            <div className="relative">
              <div className="absolute left-4 top-4 bottom-4 w-px bg-white/10" />
              <motion.div
                className="absolute left-4 top-4 bottom-4 w-px origin-top bg-linear-to-b from-[#22C55E] via-[#4ADE80] to-transparent"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />

              <div className="space-y-4">
                {items.map((it, idx) => (
                  <motion.article
                    key={it.year}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: Math.min(0.35, idx * 0.06),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative pl-10"
                  >
                    <div className="absolute left-[10px] top-[18px] h-3 w-3 rounded-full bg-[#22C55E] shadow-[0_0_0_4px_rgba(34,197,94,0.14)]" />
                    <div className="rounded-2xl border border-white/10 bg-[rgba(15,23,42,0.65)] p-5 transition group-hover:border-[rgba(34,197,94,0.35)]">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="font-display text-lg font-semibold text-white">
                          {it.year} — {it.title}
                        </div>
                        <div
                          className={[
                            "inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1",
                            badgeStyles[it.badge],
                          ].join(" ")}
                        >
                          {it.badge}
                        </div>
                      </div>

                      <div className="mt-3 grid gap-3 md:grid-cols-[1.2fr_0.9fr]">
                        <ul className="space-y-1 font-body text-sm text-white/75">
                          {it.points.map((p) => (
                            <li key={p} className="flex gap-2">
                              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap content-start gap-2">
                          {it.tech.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-body text-xs font-semibold text-white/75"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 max-h-0 overflow-hidden text-white/70 transition-all duration-300 group-hover:max-h-28">
                        <p className="font-body text-sm">
                          Direct answer: this year improved my speed,
                          reliability, and delivery quality for real clients.
                        </p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

