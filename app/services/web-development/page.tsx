import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Web Development Services in Kashmir",
  description:
    "Fast, secure, SEO-friendly websites built with Next.js, WordPress, Shopify and Laravel. Web development services by Musaib Lone in Sopore, Kashmir.",
  alternates: { canonical: "/services/web-development" },
};

export default function WebDevelopmentServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="Web Development"
        subtitle="I build performance-first websites and web apps that feel premium, rank well, and convert — whether you need WordPress, Next.js, Shopify, or Laravel."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="tmk-card rounded-3xl p-6 lg:col-span-2">
          <div className="font-display text-xl font-semibold text-white">
            What’s included
          </div>
          <ul className="mt-4 space-y-2 font-body text-sm text-white/75">
            <li>SEO-first structure (headings, internal links, schema-ready)</li>
            <li>Mobile-first UI with strong Core Web Vitals</li>
            <li>Security basics (headers, forms, validation)</li>
            <li>Deployment + handover</li>
          </ul>
        </div>
        <div className="tmk-card rounded-3xl p-6">
          <div className="font-display text-xl font-semibold text-white">Tools</div>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Next.js", "WordPress", "Laravel", "Shopify", "WHM/cPanel"].map((t) => (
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

      <div className="mt-10 tmk-card rounded-3xl p-8 md:p-10">
        <div className="font-display text-2xl font-semibold text-white">
          Ready to build?
        </div>
        <p className="mt-3 max-w-3xl font-body text-base text-white/75">
          Share your business, pages you need, and any reference sites — I’ll send
          a clear plan and a quote.
        </p>
        <div className="mt-6">
          <Link
            href="/contact"
            className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
          >
            Get a free quote
          </Link>
        </div>
      </div>
    </div>
  );
}

