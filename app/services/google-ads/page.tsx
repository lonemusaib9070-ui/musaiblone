import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Google Ads Services in Kashmir",
  description:
    "Google Ads campaign setup and optimization for Kashmir businesses. Get more calls and leads with search ads and conversion-focused landing pages by Musaib Lone.",
  alternates: { canonical: "/services/google-ads" },
};

export default function GoogleAdsServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="Google Ads"
        subtitle="Get more calls, leads, and bookings with conversion-focused Google Ads campaigns built for Kashmir audiences and high-intent queries."
      />

      <div className="tmk-card rounded-3xl p-6">
        <div className="font-display text-xl font-semibold text-white">
          What’s included
        </div>
        <ul className="mt-4 grid gap-2 font-body text-sm text-white/75 md:grid-cols-2">
          <li>Campaign structure + keywords + negatives</li>
          <li>Ad copy + extensions</li>
          <li>Conversion tracking guidance (GA4)</li>
          <li>Landing page optimization suggestions</li>
        </ul>
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          Start a campaign
        </Link>
      </div>
    </div>
  );
}

