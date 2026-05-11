"use client";

import { Reveal } from "@/components/tmk/reveal";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "Are you available for Kashmir-based businesses?",
    a: "Yes. I work with businesses across Kashmir, including Srinagar and Anantnag, for websites, web apps, and SEO optimization.",
  },
  {
    q: "Do you build SEO-ready websites?",
    a: "Yes. I implement clean metadata, internal linking, schema markup, fast loading pages, and content structure optimized for local keywords like 'web developer in Kashmir'.",
  },
  {
    q: "What tech stack do you use?",
    a: "Next.js (App Router), Tailwind CSS, Framer Motion, and modern form validation. I choose tooling based on performance, maintainability, and SEO needs.",
  },
  {
    q: "How long does a typical website take?",
    a: "A premium landing page usually takes 3–7 days. A full multi-page site or web app can take 2–6 weeks depending on scope and content readiness.",
  },
] as const;

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16">
      <div className="container">
        <Reveal className="mb-10">
          <h2 className="font-accent text-3xl font-semibold tracking-tight text-white md:text-4xl">
            <span className="tmk-underline">FAQ (AEO)</span>
          </h2>
          <p className="mt-5 max-w-2xl font-body text-base text-white/75">
            Short, direct answers for voice search and quick decisions.
          </p>
        </Reveal>

        <div className="grid gap-4">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <Reveal key={f.q} delay={idx * 0.04}>
                <button
                  type="button"
                  onClick={() => setOpen((v) => (v === idx ? null : idx))}
                  className="tmk-card w-full rounded-3xl p-6 text-left transition hover:border-[rgba(34,197,94,0.35)]"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-display text-lg font-semibold text-white">
                        {f.q}
                      </div>
                      <div
                        className={[
                          "mt-3 overflow-hidden font-body text-sm leading-relaxed text-white/75 transition-all duration-300",
                          isOpen ? "max-h-40" : "max-h-0",
                        ].join(" ")}
                      >
                        {f.a}
                      </div>
                    </div>
                    <ChevronDown
                      className={[
                        "mt-1 h-5 w-5 shrink-0 text-white/70 transition",
                        isOpen ? "rotate-180 text-[#4ADE80]" : "",
                      ].join(" ")}
                      aria-hidden
                    />
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

