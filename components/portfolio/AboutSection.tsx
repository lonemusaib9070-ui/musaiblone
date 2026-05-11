"use client";

import { Reveal } from "@/components/tmk/reveal";
import { Download, Sparkles } from "lucide-react";

const skills = [
  "Next.js (App Router)",
  "React + TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "SEO + Schema",
  "Performance (Lighthouse)",
  "Accessibility (WCAG)",
  "Deployment + SSL",
] as const;

export function AboutSection() {
  return (
    <section id="about" className="py-16">
      <div className="container">
        <Reveal className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-body text-xs font-semibold tracking-[0.16em] text-white/80">
              <Sparkles className="h-4 w-4 text-[#4ADE80]" aria-hidden />
              Quick facts & direct answers
            </div>

            <h2 className="mt-5 font-accent text-3xl font-semibold tracking-tight text-white md:text-4xl">
              <span className="tmk-underline">About Danish</span>
            </h2>

            <p className="mt-6 font-body text-base leading-relaxed text-white/75">
              I&apos;m Danish, a web developer in Kashmir. I build modern
              websites and full-stack applications for businesses in{" "}
              <span className="text-[#4ADE80]">Srinagar</span>,{" "}
              <span className="text-[#4ADE80]">Anantnag</span>, and across the
              region — focusing on speed, SEO, and clean UI that works on every
              device.
            </p>

            <p className="mt-4 font-body text-sm text-white/70">
              Direct answer: if you want{" "}
              <span className="text-[#4ADE80]">Kashmir web design</span> with
              strong SEO and premium motion, I can take your project from idea
              to production.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-body text-xs font-semibold text-white/75"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/resume.pdf"
                className="tmk-btn tmk-btn--solid inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-body text-sm font-semibold text-white ring-1 ring-[rgba(34,197,94,0.35)]"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download Resume
              </a>
              <a
                href="#contact"
                className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-7 py-3.5 font-body text-sm font-semibold text-white"
              >
                Contact me
              </a>
            </div>
          </div>

          <div className="lg:justify-self-end">
            <div className="tmk-card overflow-hidden rounded-3xl p-6">
              <div className="relative aspect-5/4 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(900px_circle_at_10%_10%,rgba(34,197,94,0.18),transparent_50%),radial-gradient(700px_circle_at_90%_30%,rgba(74,222,128,0.12),transparent_55%)]">
                <div className="absolute inset-0 bg-linear-to-b from-white/0 via-white/0 to-black/35" />
                <div className="absolute inset-x-6 bottom-6 rounded-2xl border border-white/10 bg-black/35 p-5 backdrop-blur-md">
                  <div className="font-display text-lg font-semibold text-white">
                    My approach
                  </div>
                  <p className="mt-2 font-body text-sm text-white/75">
                    Clarity first, then motion. SEO structure + accessibility
                    baked in. Performance as a feature — not an afterthought.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

