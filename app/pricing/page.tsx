import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Affordable Web Design Pricing Plans",
  description:
    "Affordable web design and development pricing plans starting at $199. Choose from Starter, Professional, or Premium plans. Serving clients in Kashmir and worldwide.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Pricing"
        title="Simple plans, premium outcomes"
        subtitle="Pick a plan based on your goals. If you’re unsure, message me on WhatsApp and I’ll recommend the best fit."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="tmk-card rounded-3xl p-7">
          <div className="font-display text-xl font-semibold text-white">
            Starter
          </div>
          <div className="mt-2 font-body text-sm text-white/70">
            $199 • One-time
          </div>
          <ul className="mt-6 space-y-2 font-body text-sm text-white/75">
            <li>Up to 5 pages</li>
            <li>Mobile responsive design</li>
            <li>Basic SEO optimization</li>
            <li>Contact form integration</li>
            <li>1 round of revisions</li>
          </ul>
          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/contact"
              className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
            >
              Get Starter
            </Link>
          </div>
        </div>

        <div className="tmk-card rounded-3xl p-7 ring-1 ring-[rgba(244,161,27,0.35)]">
          <div className="inline-flex w-fit rounded-full bg-[rgba(244,161,27,0.14)] px-3 py-1 font-body text-xs font-semibold text-(--color-gold)">
            Most popular
          </div>
          <div className="mt-3 font-display text-xl font-semibold text-white">
            Professional
          </div>
          <div className="mt-2 font-body text-sm text-white/70">
            $449 • One-time
          </div>
          <ul className="mt-6 space-y-2 font-body text-sm text-white/75">
            <li>Up to 10 pages</li>
            <li>Modern custom UI/UX</li>
            <li>SEO + speed optimization</li>
            <li>WhatsApp &amp; live chat integration</li>
            <li>Blog/Portfolio setup</li>
            <li>2 rounds of revisions</li>
            <li>Free SSL setup</li>
            <li>E-commerce store</li>
          </ul>
          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/contact"
              className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
            >
              Get Professional
            </Link>
          </div>
        </div>

        <div className="tmk-card rounded-3xl p-7">
          <div className="font-display text-xl font-semibold text-white">
            Premium Monthly
          </div>
          <div className="mt-2 font-body text-sm text-white/70">
            ₹16,501/month
          </div>
          <ul className="mt-6 space-y-2 font-body text-sm text-white/75">
            <li>Stunning modern designs</li>
            <li>Professional stock images</li>
            <li>SEO-friendly setup</li>
            <li>Google Maps integration</li>
            <li>Click-to-call buttons</li>
            <li>Active/animated backgrounds</li>
            <li>Fully mobile responsive</li>
            <li>Contact forms</li>
          </ul>
          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/contact"
              className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
            >
              Start Premium
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-14 tmk-card rounded-3xl p-8 md:p-10">
        <div className="font-display text-2xl font-semibold text-white">
          Not sure which plan fits?
        </div>
        <p className="mt-3 max-w-3xl font-body text-base text-white/75">
          Message me your business type + goal (leads, bookings, sales), and I’ll
          suggest the best plan.
        </p>
        <div className="mt-6">
          <Link
            href="https://wa.me/919682697497?text=Hi%20Musaib%2C%20I%27m%20not%20sure%20which%20plan%20fits.%20Can%20you%20recommend%20one%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
          >
            Let’s talk on WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}

