"use client";

import Link from "next/link";
import { Reveal } from "./reveal";
import { ArrowUp, GitFork, Link2, Mail } from "lucide-react";
import { useMemo } from "react";

const quick = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#070A12] text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(900px_circle_at_50%_120%,rgba(244,161,27,0.22),transparent_55%)]" />
      <div className="mx-auto max-w-7xl px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={0.0} className="space-y-4">
            <div className="font-display text-xl font-semibold">Musaib Lone</div>
            <p className="font-body text-sm text-white/70">
              Web designer &amp; developer based in Sopore, Kashmir — crafting
              fast, secure, SEO-friendly websites for clients worldwide.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="mailto:support@musaiblone.com"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white/85 transition hover:border-[rgba(244,161,27,0.55)] hover:bg-[rgba(244,161,27,0.14)]"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" aria-hidden />
                <span className="font-body text-xs font-semibold">Email</span>
              </Link>
              <Link
                href="https://x.com/lonemusaib9070"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white/85 transition hover:border-[rgba(244,161,27,0.55)] hover:bg-[rgba(244,161,27,0.14)]"
                aria-label="X (Twitter)"
              >
                <GitFork className="h-4 w-4" aria-hidden />
                <span className="font-body text-xs font-semibold">X</span>
              </Link>
              <Link
                href="https://in.linkedin.com/in/musaib-ashraf-ab453b308"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-white/85 transition hover:border-[rgba(244,161,27,0.55)] hover:bg-[rgba(244,161,27,0.14)]"
                aria-label="LinkedIn"
              >
                <Link2 className="h-4 w-4" aria-hidden />
                <span className="font-body text-xs font-semibold">LinkedIn</span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-4">
            <div className="font-body text-sm font-semibold uppercase tracking-wider text-white/85">
              Quick Links
            </div>
            <ul className="space-y-2">
              {quick.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-2 font-body text-sm text-white/70 transition hover:text-white"
                  >
                    <span className="translate-y-0 transition group-hover:-translate-y-0.5">
                      →
                    </span>
                    <span className="relative">
                      {l.label}
                      <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-(--color-gold) transition-all group-hover:w-full" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.16} className="space-y-4">
            <div className="font-body text-sm font-semibold uppercase tracking-wider text-white/85">
              Services
            </div>
            <ul className="space-y-2">
              {[
                "Web Development",
                "SEO",
                "WordPress",
                "Google Ads",
                "App Development",
                "Social Media Management",
                "Graphic Design",
              ].map((name) => (
                <li key={name} className="font-body text-sm text-white/70">
                  <span className="font-accent italic text-white/85">{name}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24} className="space-y-4">
            <div className="font-body text-sm font-semibold uppercase tracking-wider text-white/85">
              Contact
            </div>
            <div className="space-y-2 font-body text-sm text-white/70">
              <p>Tujjar Sharif, Sopore, Baramulla, J&amp;K, India – 193201</p>
              <p>support@musaiblone.com</p>
              <p>WhatsApp: +91 96826 97497</p>
            </div>
            <Link
              href="/contact"
              className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
            >
              Send a Message
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 border-t border-[#385D8A]/40 pt-8">
          <div className="flex flex-col gap-4 text-center font-body text-xs text-white/60 md:flex-row md:items-center md:justify-between md:text-left">
            <div>© {year} Musaib Lone. All Rights Reserved.</div>
            <div>Sopore • Baramulla • Kashmir • Worldwide</div>
            <div className="flex items-center justify-center gap-4 md:justify-end">
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white/75 transition hover:border-[rgba(244,161,27,0.55)] hover:bg-[rgba(244,161,27,0.14)] hover:text-white"
                aria-label="Scroll to top"
              >
                <ArrowUp className="h-4 w-4" aria-hidden />
                <span className="font-body text-xs font-semibold">Top</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

