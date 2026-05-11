"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

function Mark({ className }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <path
        d="M7 12.5c0-3.6 2.7-6.5 6-6.5 2.9 0 5.3 2.2 5.8 5.2.1.7-.4 1.3-1.1 1.3H15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7.2 12.6H6.2c-1.5 0-2.7 1.3-2.6 2.8.1 1.5 1.3 2.6 2.8 2.6h8.8c1.6 0 2.9-1.3 2.9-2.9 0-1.1-.6-2.1-1.5-2.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  const active = useMemo(() => pathname ?? "/", [pathname]);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={[
          "mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6",
          solid
            ? "tmk-glass border-b border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-lg px-2 py-1"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(244,161,27,0.12)] text-(--color-gold) ring-1 ring-[rgba(244,161,27,0.25)] transition group-hover:bg-[rgba(232,67,90,0.14)]">
            <Mark />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Musaib Lone
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => {
            const isActive = item.href === active;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "nav-underline font-body text-sm font-medium tracking-wide transition",
                  isActive ? "text-(--color-gold)" : "text-white/80 hover:text-white",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="https://wa.me/919682697497?text=Hi%20Musaib%2C%20I%27m%20interested%20in%20a%20website%20project.%20Can%20we%20talk%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="tmk-btn tmk-btn--solid hidden rounded-full px-5 py-2.5 text-sm font-semibold text-black shadow-[0_18px_50px_rgba(0,0,0,0.35)] ring-1 ring-[rgba(244,161,27,0.35)] md:inline-flex"
          >
            Hire Me
          </Link>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white shadow-sm backdrop-blur-md md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Open menu"
          >
            <span className="relative block h-4 w-5">
              <span
                className={[
                  "absolute left-0 top-0 block h-[2px] w-full bg-white transition",
                  open ? "translate-y-[7px] rotate-45" : "",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-[7px] block h-[2px] w-full bg-white transition",
                  open ? "opacity-0" : "opacity-100",
                ].join(" ")}
              />
              <span
                className={[
                  "absolute left-0 top-[14px] block h-[2px] w-full bg-white transition",
                  open ? "-translate-y-[7px] -rotate-45" : "",
                ].join(" ")}
              />
            </span>
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 pb-4">
              <div className="tmk-glass rounded-2xl p-4">
                <div className="flex flex-col gap-2">
                  {nav.map((item) => {
                    const isActive = item.href === active;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={[
                          "rounded-xl px-4 py-3 font-body text-sm font-semibold transition",
                          isActive
                            ? "bg-[rgba(244,161,27,0.12)] text-(--color-gold)"
                            : "text-white/80 hover:bg-white/5 hover:text-white",
                        ].join(" ")}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="https://wa.me/919682697497?text=Hi%20Musaib%2C%20I%27m%20interested%20in%20a%20website%20project.%20Can%20we%20talk%3F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tmk-btn tmk-btn--solid mt-2 inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-black"
                  >
                    Hire Me on WhatsApp
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

