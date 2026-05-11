"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SplitText } from "@/components/animations/SplitText";

export function HeroSection() {
  const roles = useMemo(
    () => ["Web Developer", "UI/UX Designer", "SEO Expert", "Kashmir’s #1 Dev"],
    [],
  );
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = window.setInterval(
      () => setRoleIndex((i) => (i + 1) % roles.length),
      2200,
    );
    return () => window.clearInterval(t);
  }, [roles.length]);

  return (
    <section id="home" className="relative isolate overflow-hidden pt-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_20%_10%,rgba(244,161,27,0.18),transparent_45%),radial-gradient(900px_circle_at_80%_30%,rgba(232,67,90,0.12),transparent_45%)]" />
        <div className="absolute inset-0 bg-linear-to-b from-[#070A12] via-[#080B14] to-[#070A12]" />
        <div className="absolute inset-0 opacity-50 [background:var(--gradient-glow)]" />
      </div>

      <div className="container pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 font-body text-xs font-semibold tracking-[0.16em] text-white/85"
            >
              <MapPin className="h-4 w-4 text-(--color-gold)" aria-hidden />
              Sopore • Baramulla • Kashmir
            </motion.p>

            <div className="mt-6">
              <div className="font-body text-sm font-semibold tracking-wide text-white/70">
                👋 Hi there, I&apos;m
              </div>
              <div className="mt-2 font-display text-5xl font-black leading-[0.98] tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
                <SplitText text="MUSAIB LONE" />
              </div>
              <div className="mt-3 font-body text-sm font-semibold tracking-wide text-white/80">
                <span className="text-(--color-gold)">{roles[roleIndex]}</span>{" "}
                <span className="text-white/50">•</span>{" "}
                <span className="text-white/70">Crafting Intuitive Digital Experiences</span>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.7 }}
              className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/75"
            >
              Hi 👋 I&apos;m Musaib — I build fast, secure, and SEO-friendly websites
              for clients worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.7 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="https://wa.me/919682697497?text=Hi%20Musaib%2C%20I%27m%20interested%20in%20a%20website%20project.%20Can%20we%20talk%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black shadow-[0_18px_60px_rgba(0,0,0,0.42)] ring-1 ring-[rgba(244,161,27,0.35)]"
              >
                Hire Me on WhatsApp
              </a>
              <a
                href="/portfolio"
                className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-7 py-3.5 font-body text-sm font-semibold text-white"
              >
                View My Portfolio
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-10 grid max-w-xl grid-cols-3 gap-3"
            >
              {[
                { label: "Years", value: "3+" },
                { label: "Projects", value: "100+" },
                { label: "Happy Clients", value: "100+" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="font-display text-2xl font-semibold text-(--color-gold)">
                    {s.value}
                  </div>
                  <div className="mt-1 font-body text-xs text-white/70">
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="lg:justify-self-end">
            <div className="tmk-card overflow-hidden rounded-3xl">
              <div className="relative aspect-4/3 bg-[radial-gradient(600px_circle_at_30%_20%,rgba(244,161,27,0.18),transparent_55%)]">
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center">
                    <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-(--color-gold)">
                      ML
                    </div>
                    <div className="mt-4 font-body text-sm font-semibold text-white">
                      Musaib Lone
                    </div>
                    <div className="mt-1 font-body text-xs text-white/65">
                      Photo placeholder (replace with your image in `/public/images`)
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 ring-1 ring-[rgba(244,161,27,0.22)]" />
                <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/0 to-black/0" />
              </div>
              <div className="p-5">
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "WordPress", "PHP", "Laravel"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-code text-xs font-semibold text-white/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="/#services"
              className="mt-6 inline-flex w-full items-center justify-center gap-3 text-white/80"
              aria-label="Scroll to services"
            >
              <span className="font-body text-xs uppercase tracking-[0.2em]">
                Scroll
              </span>
              <span className="tmk-bounce inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
                ↓
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

