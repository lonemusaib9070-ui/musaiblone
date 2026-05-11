import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title: "Web Design & Development Projects | Portfolio",
  description:
    "View Musaib Lone's portfolio of web design and development projects including WordPress, Next.js, Laravel, and e-commerce websites built for clients in Kashmir and worldwide.",
  alternates: { canonical: "/portfolio" },
};

const projects = [
  {
    slug: "artistaan-kashmir",
    title: "Artistaan Kashmir",
    category: "E-Commerce",
    tech: ["WordPress", "WooCommerce", "SEO"],
    url: "https://artistaankashmir.com",
  },
  {
    slug: "prezen-international",
    title: "Prezen International IT Solutions",
    category: "Web Development",
    tech: ["Design", "Development"],
    url: "https://prezen.co",
  },
  {
    slug: "hotel-kashmir",
    title: "Hotel Kashmir",
    category: "Laravel",
    tech: ["Laravel", "Payments"],
    url: "https://hotel.musaiblone.com",
  },
  {
    slug: "travel-kashmir",
    title: "Travel Kashmir Landing Page",
    category: "Marketing",
    tech: ["Landing Page", "SEO"],
    url: "https://travel.musaiblone.com",
  },
  {
    slug: "sumidesignstudio",
    title: "Sumidesignstudio",
    category: "Design",
    tech: ["Design", "Performance"],
    url: "https://sumidesignstudio.com",
  },
] as const;

export default function PortfolioPage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Portfolio"
        title="Selected work"
        subtitle="Case studies across Kashmir and global clients — focused on speed, premium UI, and SEO-first structure."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/portfolio/${p.slug}`}
            className="tmk-card tmk-hoverlift rounded-3xl p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-xl font-semibold text-white">
                  {p.title}
                </div>
                <div className="mt-1 font-body text-sm text-white/70">
                  {p.category}
                </div>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-body text-xs font-semibold text-white/70">
                View →
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-code text-xs font-semibold text-white/75"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-5 font-body text-sm text-(--color-gold)">
              Case study
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

