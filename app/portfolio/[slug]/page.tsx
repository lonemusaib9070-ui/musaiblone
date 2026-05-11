import type { Metadata } from "next";
import Link from "next/link";

const projects = [
  {
    slug: "artistaan-kashmir",
    title: "Artistaan Kashmir",
    overview: "E-commerce store for Kashmiri handicrafts and Pashmina products.",
    tech: ["WordPress", "WooCommerce", "SEO"],
    liveUrl: "https://artistaankashmir.com",
  },
  {
    slug: "prezen-international",
    title: "Prezen International IT Solutions",
    overview: "Company website with premium UI, fast load, and SEO-ready structure.",
    tech: ["Design", "Development"],
    liveUrl: "https://prezen.co",
  },
  {
    slug: "hotel-kashmir",
    title: "Hotel Kashmir",
    overview: "Laravel booking site with payment integrations for smooth conversions.",
    tech: ["Laravel", "PayPal", "Razorpay", "Stripe"],
    liveUrl: "https://hotel.musaiblone.com",
  },
  {
    slug: "travel-kashmir",
    title: "Travel Kashmir Landing Page",
    overview: "High-converting landing page for tourism leads and inquiries.",
    tech: ["Landing Page", "SEO", "Performance"],
    liveUrl: "https://travel.musaiblone.com",
  },
  {
    slug: "sumidesignstudio",
    title: "Sumidesignstudio",
    overview: "Architecture studio site with strong typography and performance tuning.",
    tech: ["Design", "Performance"],
    liveUrl: "https://sumidesignstudio.com",
  },
] as const;

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return { title: "Project" };

  return {
    title: `${p.title} | Project Case Study`,
    description: p.overview,
    alternates: { canonical: `/portfolio/${p.slug}` },
    openGraph: {
      title: p.title,
      description: p.overview,
      url: `/portfolio/${p.slug}`,
      type: "article",
    },
  };
}

export default function ProjectPage({ params }: { params: Params }) {
  const p = projects.find((x) => x.slug === params.slug);
  if (!p) return null;

  return (
    <div className="container pt-28">
      <div className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
        Portfolio
      </div>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
        {p.title}
      </h1>
      <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-white/75">
        {p.overview}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-code text-xs font-semibold text-white/75"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
        >
          View Live Site
        </Link>
        <Link
          href="/portfolio"
          className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-7 py-3.5 font-body text-sm font-semibold text-white"
        >
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}

