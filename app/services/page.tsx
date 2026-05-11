import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Web Design & Development Services in Kashmir",
  description:
    "Professional web development, SEO, WordPress, Google Ads, app development, social media & graphic design services in Kashmir. Get a free quote from Musaib Lone.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    slug: "web-development",
    title: "Web Development",
    desc: "Next.js, WordPress, Shopify, Laravel — fast builds, clean UX, strong security.",
  },
  {
    slug: "seo",
    title: "SEO",
    desc: "Kashmir-focused SEO strategy: technical SEO, on-page, Local SEO, content.",
  },
  {
    slug: "wordpress",
    title: "WordPress",
    desc: "Custom themes, WooCommerce, performance, security hardening and maintenance.",
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    desc: "Search + Performance Max campaigns built to drive calls, leads, and sales.",
  },
  {
    slug: "app-development",
    title: "App Development",
    desc: "Modern web apps that feel native: dashboards, portals, booking, CRM flows.",
  },
  {
    slug: "social-media",
    title: "Social Media Management",
    desc: "Content strategy, posting system, profile optimization, paid boosts when needed.",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    desc: "Logos, brand kits, social creatives, print-ready designs with strong identity.",
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Services"
        title="What I can do for your business"
        subtitle="From Sopore to worldwide clients — I help brands launch websites that look premium, load fast, and rank for high-intent searches."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, idx) => (
          <Link
            key={s.slug}
            href={`/services/${s.slug}`}
            className="tmk-card tmk-hoverlift rounded-3xl p-6"
          >
            <div className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              {String(idx + 1).padStart(2, "0")}
            </div>
            <div className="mt-3 font-display text-xl font-semibold text-white">
              {s.title}
            </div>
            <p className="mt-2 font-body text-sm leading-relaxed text-white/75">
              {s.desc}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 font-body text-sm font-semibold text-(--color-gold)">
              Learn more <span aria-hidden>→</span>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-14 tmk-card rounded-3xl p-8 md:p-10">
        <div className="font-display text-2xl font-semibold text-white">
          Want a free quote?
        </div>
        <p className="mt-3 max-w-3xl font-body text-base text-white/75">
          Tell me what you’re building and your timeline — I’ll respond with a
          clear plan, estimated cost, and the fastest route to launch.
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

