import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const lastModified = new Date();

  const base = {
    lastModified,
    changeFrequency: "monthly" as const,
  };

  return [
    { url: `${baseUrl}/`, ...base, priority: 1 },
    { url: `${baseUrl}/about`, ...base, priority: 0.8 },
    { url: `${baseUrl}/services`, ...base, priority: 0.8 },
    { url: `${baseUrl}/portfolio`, ...base, priority: 0.8 },
    { url: `${baseUrl}/pricing`, ...base, priority: 0.7 },
    { url: `${baseUrl}/blog`, ...base, priority: 0.7 },
    { url: `${baseUrl}/contact`, ...base, priority: 0.9 },
  ];
}

