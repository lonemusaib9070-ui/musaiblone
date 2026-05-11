"use client";

import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [p, setP] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = Math.max(1, el.scrollHeight - el.clientHeight);
      setP((el.scrollTop / max) * 100);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-60 h-[2px] bg-transparent">
      <div
        className="h-full bg-linear-to-r from-(--color-gold) via-(--color-rose) to-(--color-gold)"
        style={{ width: `${p}%` }}
      />
    </div>
  );
}

