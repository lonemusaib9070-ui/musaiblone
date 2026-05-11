import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "SEO Services in Kashmir",
  description:
    "SEO services for Kashmir businesses: Local SEO, on-page SEO, technical SEO, content strategy, and conversion-focused landing pages by Musaib Lone (Sopore).",
  alternates: { canonical: "/services/seo" },
};

export default function SeoServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="SEO"
        subtitle="SEO that’s built for outcomes: more calls, more leads, and stronger rankings across Sopore, Baramulla, Srinagar, and wider Kashmir queries."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="tmk-card rounded-3xl p-6 lg:col-span-2">
          <div className="font-display text-xl font-semibold text-white">
            What’s included
          </div>
          <ul className="mt-4 space-y-2 font-body text-sm text-white/75">
            <li>Local SEO + NAP consistency + GBP guidance</li>
            <li>Keyword research for Kashmir intent + long-tail</li>
            <li>On-page structure (H1/H2/H3, internal links, metadata)</li>
            <li>Technical SEO (sitemaps, schema, performance)</li>
          </ul>
        </div>
        <div className="tmk-card rounded-3xl p-6">
          <div className="font-display text-xl font-semibold text-white">Tools</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["GA4", "Search Console", "Schema", "Content strategy"].map((t) => (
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

      <div className="mt-10">
        <Link
          href="/contact"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          Request an SEO audit
        </Link>
      </div>
    </div>
  );
}

