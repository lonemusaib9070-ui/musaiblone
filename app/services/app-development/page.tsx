import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "App Development Services in Kashmir",
  description:
    "Web app development for dashboards, portals, booking systems, and custom business tools. Built by Musaib Lone in Sopore, Kashmir.",
  alternates: { canonical: "/services/app-development" },
};

export default function AppDevelopmentServicePage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Service"
        title="App Development"
        subtitle="Custom web applications that streamline your workflow — built with modern UX, performance, and security in mind."
      />

      <div className="tmk-card rounded-3xl p-6">
        <div className="font-display text-xl font-semibold text-white">
          Typical builds
        </div>
        <ul className="mt-4 grid gap-2 font-body text-sm text-white/75 md:grid-cols-2">
          <li>Admin dashboards</li>
          <li>Booking &amp; inquiry systems</li>
          <li>Customer portals</li>
          <li>Internal tools for teams</li>
        </ul>
      </div>

      <div className="mt-10">
        <Link
          href="/contact"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          Build my app
        </Link>
      </div>
    </div>
  );
}

