"use client";

import { TmkImage as Image } from "@/components/tmk/TmkImage";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useMemo } from "react";

type HeroProps = {
  image: string;
  heading: string;
  subheading: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  height?: "screen" | "lg";
};

function splitLines(text: string) {
  // Break into 2 lines where possible (simple heuristic)
  const words = text.split(" ").filter(Boolean);
  if (words.length <= 4) return [text];
  const mid = Math.ceil(words.length / 2);
  return [words.slice(0, mid).join(" "), words.slice(mid).join(" ")];
}

export function Hero({
  image,
  heading,
  subheading,
  primaryCta,
  secondaryCta,
  height = "screen",
}: HeroProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, 120]);

  const lines = useMemo(() => splitLines(heading), [heading]);

  return (
    <section
      className={[
        "relative isolate overflow-hidden",
        height === "screen" ? "min-h-svh" : "min-h-[70svh]",
      ].join(" ")}
    >
      <motion.div style={{ y }} className="absolute inset-0 -z-10">
        <Image
          src={image}
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 -z-10 bg-[#1f3a5f]/30" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-black/35 via-black/10 to-black/35" />

      {/* floating decoration */}
      <div className="pointer-events-none absolute left-[10%] top-[18%] -z-10 opacity-80">
        <div className="tmk-float h-16 w-16 rounded-[24px] border border-white/15 bg-white/10 backdrop-blur-md" />
      </div>
      <div className="pointer-events-none absolute right-[14%] top-[28%] -z-10 opacity-70">
        <div className="tmk-float h-12 w-12 rounded-full border border-white/15 bg-white/10 backdrop-blur-md [animation-duration:7.4s]" />
      </div>

      <div className="container flex min-h-[inherit] items-center pt-24">
        <div className="mx-auto w-full max-w-4xl text-center text-white">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto"
          >
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-body text-xs font-semibold tracking-[0.18em] text-white/90">
              LIMITED OFFER - UPTO 20% OFF SUMMER PACKAGES
            </div>
            <div className="mt-4 font-accent tracking-wide text-white/90">
              Take Me Kashmir
            </div>

            <div className="mt-5 space-y-2">
              {lines.map((line, idx) => (
                <motion.h1
                  key={line}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: idx * 0.2,
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
                >
                  {line}
                </motion.h1>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mx-auto mt-6 max-w-2xl font-body text-base text-white/85 sm:text-lg"
            >
              {subheading}
            </motion.p>

            {(primaryCta || secondaryCta) && (
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.7 }}
                className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
              >
                {primaryCta ? (
                  <Link
                    href={primaryCta.href}
                    className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-white shadow-[0_18px_50px_rgba(0,0,0,0.25)] ring-1 ring-white/15"
                  >
                    {primaryCta.label}
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/10 px-7 py-3.5 font-body text-sm font-semibold text-white backdrop-blur-md"
                  >
                    {secondaryCta.label}
                  </Link>
                ) : null}
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <a
          href="#content"
          className="inline-flex flex-col items-center gap-2 text-white/85"
        >
          <span className="font-body text-xs uppercase tracking-[0.2em]">
            Scroll
          </span>
          <span className="tmk-bounce inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
            ↓
          </span>
        </a>
      </div>
    </section>
  );
}

