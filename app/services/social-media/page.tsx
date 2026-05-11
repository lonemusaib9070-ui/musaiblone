import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Social Media Management in Kashmir",
  description:
    "Social media management for Kashmir businesses: content planning, posting, profile optimization, and growth strategy by Musaib Lone (Sopore).",
  alternates: { canonical: "/services/social-media" },
};

export default function SocialMediaServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="Social Media Management"
        subtitle="A consistent content system for Instagram, Facebook, and YouTube — designed to build trust and drive inquiries."
      />

      <div className="tmk-card rounded-3xl p-6">
        <div className="font-display text-xl font-semibold text-white">
          What’s included
        </div>
        <ul className="mt-4 grid gap-2 font-body text-sm text-white/75 md:grid-cols-2">
          <li>Monthly content plan</li>
          <li>Profile optimization</li>
          <li>Posting schedule + best times</li>
          <li>Campaign support (optional)</li>
        </ul>
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          Grow my socials
        </Link>
      </div>
    </div>
  );
}

