"use client";

import { motion } from "framer-motion";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10">
      {eyebrow ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.5 }}
          className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white/60"
        >
          {eyebrow}
        </motion.div>
      ) : null}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl"
      >
        <span className="tmk-underline">{title}</span>
      </motion.h2>
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ delay: 0.08, duration: 0.7 }}
          className="mt-5 max-w-3xl font-body text-base leading-relaxed text-white/75"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}

