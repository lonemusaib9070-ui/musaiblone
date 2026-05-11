import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getAllBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Web Design & SEO Blog | Kashmir Digital Marketing Tips",
  description:
    "Read expert articles on web development, SEO, digital marketing, and business tips targeting Kashmir businesses. Updated regularly by Musaib Lone.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts().sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Blog"
        title="Web dev + SEO insights for Kashmir businesses"
        subtitle="Short, practical answers first — then deep dives. Explore Next.js, WordPress, SEO, Google Ads, and growth tips tailored for Sopore, Baramulla, Srinagar, and beyond."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="tmk-card tmk-hoverlift rounded-3xl p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-body text-xs font-semibold text-white/70">
                {p.category}
              </span>
              <span className="font-body text-xs text-white/60">
                {p.readTimeMinutes} min read
              </span>
            </div>
            <div className="mt-4 font-display text-xl font-semibold text-white">
              {p.title}
            </div>
            <p className="mt-2 font-body text-sm leading-relaxed text-white/75">
              {p.description}
            </p>
            <div className="mt-5 font-body text-sm font-semibold text-(--color-gold)">
              Read more →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

