import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "WordPress Development in Kashmir",
  description:
    "Custom WordPress development in Kashmir: business websites, WooCommerce stores, performance optimization, and security hardening by Musaib Lone (Sopore).",
  alternates: { canonical: "/services/wordpress" },
};

export default function WordpressServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="WordPress"
        subtitle="WordPress sites that feel custom, load fast, and stay secure — from simple business websites to WooCommerce stores for Kashmir brands."
      />

      <div className="tmk-card rounded-3xl p-6">
        <div className="font-display text-xl font-semibold text-white">
          What you get
        </div>
        <ul className="mt-4 grid gap-2 font-body text-sm text-white/75 md:grid-cols-2">
          <li>Custom theme setup + clean UI</li>
          <li>WooCommerce store setup (optional)</li>
          <li>Speed optimization + caching</li>
          <li>Security basics + backups</li>
        </ul>
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          Build my WordPress site
        </Link>
      </div>
    </div>
  );
}

