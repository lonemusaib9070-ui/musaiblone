import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  category: string;
  focusKeyword: string;
  lsiKeywords?: string[];
  ogImageAlt?: string;
};

export type BlogPost = BlogFrontmatter & {
  slug: string;
  content: string;
  readTimeMinutes: number;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blogs");

export function getAllBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getBlogPost(slug: string): BlogPost | null {
  const file = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const parsed = matter(raw);
  const fm = parsed.data as Partial<BlogFrontmatter>;

  const minutes = Math.max(1, Math.round(readingTime(parsed.content).minutes));

  return {
    slug,
    title: fm.title ?? slug,
    description: fm.description ?? "",
    date: fm.date ?? new Date().toISOString().slice(0, 10),
    category: fm.category ?? "Web",
    focusKeyword: fm.focusKeyword ?? "",
    lsiKeywords: fm.lsiKeywords ?? [],
    ogImageAlt: fm.ogImageAlt ?? fm.title ?? slug,
    content: parsed.content,
    readTimeMinutes: minutes,
  };
}

export function getAllBlogPosts(): BlogPost[] {
  return getAllBlogSlugs()
    .map((s) => getBlogPost(s))
    .filter(Boolean) as BlogPost[];
}

