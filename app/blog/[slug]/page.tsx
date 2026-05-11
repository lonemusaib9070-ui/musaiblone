import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllBlogSlugs, getBlogPost } from "@/lib/blog";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/ui/JsonLd";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const p = getBlogPost(params.slug);
  if (!p) return { title: "Blog" };

  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      title: p.title,
      description: p.description,
      url: `/blog/${p.slug}`,
      type: "article",
    },
  };
}

function faqSchemaForPost(title: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is this article about?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `This article explains ${title} with practical steps and examples tailored for Kashmir businesses.`,
        },
      },
      {
        "@type": "Question",
        name: "Can Musaib Lone help implement this?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Musaib Lone provides web development, SEO, WordPress, and marketing services for clients across Kashmir and worldwide.",
        },
      },
    ],
  };
}

export default function BlogPostPage({ params }: { params: Params }) {
  const p = getBlogPost(params.slug);
  if (!p) return null;

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    author: { "@type": "Person", name: site.name },
    publisher: { "@type": "Person", name: site.name },
    datePublished: p.date,
    mainEntityOfPage: `${baseUrl}/blog/${p.slug}`,
  };

  return (
    <div className="container pt-28">
      <JsonLd id={`jsonld-article-${p.slug}`} data={articleJsonLd} />
      <JsonLd id={`jsonld-faq-${p.slug}`} data={faqSchemaForPost(p.title)} />

      <div className="mb-8">
        <Link href="/blog" className="font-body text-sm text-white/70 hover:text-white">
          ← Back to blog
        </Link>
      </div>

      <div className="tmk-card rounded-3xl p-8 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-body text-xs font-semibold text-white/70">
            {p.category}
          </span>
          <span className="font-body text-xs text-white/60">{p.date}</span>
          <span className="font-body text-xs text-white/60">
            {p.readTimeMinutes} min read
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white md:text-5xl">
          {p.title}
        </h1>
        <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-white/75">
          {p.description}
        </p>

        <div className="prose prose-invert mt-10 max-w-none prose-headings:font-display prose-p:font-body prose-li:font-body prose-a:text-(--color-gold)">
          <MDXRemote source={p.content} />
        </div>
      </div>

      <div className="mt-10 tmk-card rounded-3xl p-8 md:p-10">
        <div className="font-display text-2xl font-semibold text-white">
          Author
        </div>
        <p className="mt-3 max-w-3xl font-body text-base text-white/75">
          Musaib Lone — web designer &amp; developer in Sopore, Kashmir. I build fast,
          secure, SEO-first websites for clients worldwide.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/contact"
            className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
          >
            Contact Musaib
          </Link>
          <Link
            href={`https://wa.me/919682697497?text=${encodeURIComponent(
              `Hi Musaib, I read your blog post "${p.title}". I want help implementing this.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-7 py-3.5 font-body text-sm font-semibold text-white"
          >
            WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}

