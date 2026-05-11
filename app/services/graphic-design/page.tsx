import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Graphic Design & Branding in Kashmir",
  description:
    "Professional graphic design and branding services in Kashmir: logos, brand identity, social creatives, and print design by Musaib Lone (Sopore).",
  alternates: { canonical: "/services/graphic-design" },
};

export default function GraphicDesignServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="Graphic Design"
        subtitle="Branding that looks premium and feels consistent — from logo systems to social creatives, designed for trust and clarity."
      />

      <div className="tmk-card rounded-3xl p-6">
        <div className="font-display text-xl font-semibold text-white">
          What I design
        </div>
        <ul className="mt-4 grid gap-2 font-body text-sm text-white/75 md:grid-cols-2">
          <li>Logo + brand identity</li>
          <li>Social media creatives</li>
          <li>Business cards &amp; brochures</li>
          <li>Ad creatives &amp; banners</li>
        </ul>
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          Start branding
        </Link>
      </div>
    </div>
  );
}

