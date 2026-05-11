"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/tmk/reveal";
import { TmkImage as Image } from "@/components/tmk/TmkImage";
import { ExternalLink, GitFork } from "lucide-react";

type Project = {
  title: string;
  desc: string;
  image: string;
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  type: "Website" | "Web App" | "SEO";
};

const projects: Project[] = [
  {
    title: "Kashmir Business Landing (SEO-first)",
    desc: "A fast landing page optimized for 'web developer in Kashmir' and local service searches.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80",
    tech: ["Next.js", "Tailwind", "Schema"],
    type: "SEO",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Booking Dashboard (Full-stack)",
    desc: "Role-based dashboard with CRUD flows and responsive UX for admins and staff.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80",
    tech: ["React", "API", "DB"],
    type: "Web App",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Portfolio Template (Premium UI)",
    desc: "A black & green portfolio design system with motion, micro-interactions, and accessibility.",
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80",
    tech: ["Framer Motion", "Tailwind", "A11y"],
    type: "Website",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Local Services Site (Srinagar)",
    desc: "Geo-targeted pages for Srinagar with internal linking and FAQ AEO for voice search.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80",
    tech: ["SEO", "Content", "Schema"],
    type: "SEO",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "E-commerce UI (Mobile-first)",
    desc: "High-converting product grid, filters, and micro-interactions tuned for mobile shoppers.",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1600&q=80",
    tech: ["UI/UX", "React", "Performance"],
    type: "Website",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Server & Deployment Setup",
    desc: "SSL, caching, monitoring, and clean deploy pipelines for reliable production sites.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=80",
    tech: ["Nginx", "SSL", "Monitoring"],
    type: "Web App",
    liveUrl: "#",
    githubUrl: "#",
  },
];

function uniqueTech(ps: Project[]) {
  const set = new Set<string>();
  ps.forEach((p) => p.tech.forEach((t) => set.add(t)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<string>("All");
  const filters = useMemo(() => ["All", ...uniqueTech(projects)], []);

  const filtered = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.tech.includes(filter));
  }, [filter]);

  return (
    <section id="projects" className="tmk-section py-16">
      <div className="container">
        <Reveal className="mb-10">
          <h2 className="font-accent text-3xl font-semibold tracking-tight text-white md:text-4xl">
            <span className="tmk-underline">Projects</span>
          </h2>
          <p className="mt-5 max-w-2xl font-body text-base text-white/75">
            Featured work across websites, web apps, and SEO builds — focused on
            speed, clarity, and outcomes.
          </p>
        </Reveal>

        <Reveal className="mb-8">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => {
              const active = f === filter;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={[
                    "rounded-full px-4 py-2 font-body text-xs font-semibold ring-1 transition",
                    active
                      ? "bg-[rgba(244,161,27,0.14)] text-(--color-gold) ring-[rgba(244,161,27,0.35)]"
                      : "bg-white/5 text-white/75 ring-white/10 hover:bg-white/8 hover:text-white",
                  ].join(" ")}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.05}>
              <article className="tmk-card tmk-hoverlift overflow-hidden rounded-3xl">
                <div className="relative h-52">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/5 to-black/10" />
                  <div className="absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1 font-body text-xs font-semibold text-white ring-1 ring-white/10 backdrop-blur-md">
                    {p.type}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-white/75">
                    {p.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-body text-xs font-semibold text-white/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {p.liveUrl ? (
                      <Link
                        href={p.liveUrl}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-body text-xs font-semibold text-white/80 transition hover:border-[rgba(244,161,27,0.35)] hover:bg-[rgba(244,161,27,0.12)] hover:text-white"
                        aria-label={`Open live project: ${p.title}`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden />
                        Live
                      </Link>
                    ) : null}
                    {p.githubUrl ? (
                      <Link
                        href={p.githubUrl}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-body text-xs font-semibold text-white/80 transition hover:border-[rgba(244,161,27,0.35)] hover:bg-[rgba(244,161,27,0.12)] hover:text-white"
                        aria-label={`Open GitHub repo: ${p.title}`}
                      >
                        <GitFork className="h-4 w-4" aria-hidden />
                        GitHub
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

