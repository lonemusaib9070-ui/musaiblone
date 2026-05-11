import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "About Musaib Lone — Web Developer from Sopore, Kashmir, India",
  description:
    "Learn about Musaib Lone, a self-taught web developer from Sopore, Baramulla, Kashmir with 3+ years of experience building websites for 100+ clients worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="container pt-28">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(180deg,rgba(244,161,27,0.08),rgba(8,11,20,0)_65%)] p-10 md:p-14">
        <div className="pointer-events-none absolute -top-10 right-6 select-none font-display text-7xl font-black tracking-[-0.06em] text-white/5 md:text-9xl">
          MUSAIB
        </div>
        <div className="relative">
          <div className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            About
          </div>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
            Musaib Lone
          </h1>
          <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-white/75">
            I’m Musaib Lone — a web designer &amp; developer from Tujjar Sharif,
            Sopore, Baramulla, Jammu &amp; Kashmir, India. For 3+ years I’ve been
            crafting digital experiences for businesses in Kashmir and clients
            worldwide, with a focus on speed, security, and SEO.
          </p>
        </div>
      </div>

      <div className="mt-14">
        <SectionHeader
          eyebrow="Skills & tools"
          title="Stack I work with"
          subtitle="WordPress, Shopify, JavaScript, Next.js, PHP, HTML5, CSS3, Framer, Google Ads, Laravel, WHM/cPanel, and SEO tools."
        />

        <div className="tmk-card rounded-3xl p-6">
          <div className="flex flex-wrap gap-2">
            {[
              "Next.js",
              "WordPress",
              "Shopify",
              "JavaScript",
              "PHP",
              "Laravel",
              "Framer",
              "Google Ads",
              "SEO",
              "WHM/cPanel",
              "HTML5",
              "CSS3",
            ].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-code text-xs font-semibold text-white/75"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 tmk-card rounded-3xl p-8 md:p-10">
        <div className="font-display text-2xl font-semibold text-white">
          Want to work together?
        </div>
        <p className="mt-3 max-w-3xl font-body text-base text-white/75">
          If you need a fast, modern, SEO-friendly website — I can help you plan,
          design, build, and launch.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
          >
            Contact Musaib
          </Link>
          <Link
            href="/portfolio"
            className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-7 py-3.5 font-body text-sm font-semibold text-white"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

