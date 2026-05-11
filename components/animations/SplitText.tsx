"use client";

import { motion } from "framer-motion";

export function SplitText({
  text,
  className,
  stagger = 0.03,
}: {
  text: string;
  className?: string;
  stagger?: number;
}) {
  const chars = Array.from(text);

  return (
    <motion.span
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger } },
      }}
      aria-label={text}
      role="text"
    >
      {chars.map((c, i) => (
        <motion.span
          key={`${c}-${i}`}
          variants={{
            hidden: { y: 80, opacity: 0 },
            show: { y: 0, opacity: 1, transition: { ease: "easeOut" } },
          }}
          style={{ display: "inline-block", whiteSpace: c === " " ? "pre" : "normal" }}
          aria-hidden
        >
          {c}
        </motion.span>
      ))}
    </motion.span>
  );
}

