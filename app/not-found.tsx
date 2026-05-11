import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container pt-28">
      <div className="tmk-card rounded-3xl p-10 text-center">
        <div className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
          404
        </div>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 font-body text-base text-white/75">
          The page you’re looking for doesn’t exist. Head back home or explore
          the portfolio.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-7 py-3.5 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
          >
            Go Home
          </Link>
          <Link
            href="/portfolio"
            className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-7 py-3.5 font-body text-sm font-semibold text-white"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

