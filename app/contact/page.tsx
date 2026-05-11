import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Musaib Lone | Web Developer Kashmir | Get a Free Quote",
  description:
    "Get in touch with Musaib Lone for web development, SEO, and digital marketing services in Kashmir. WhatsApp, email, or fill the contact form for a free quote.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="container pt-28">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s build something great together"
        subtitle="Send your requirements and I’ll respond with a clear next step. For fastest response, WhatsApp works best."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="tmk-card rounded-3xl p-7">
          <div className="font-display text-xl font-semibold text-white">
            Contact details
          </div>
          <div className="mt-5 space-y-3 font-body text-sm text-white/75">
            <div>
              <div className="text-white/60">Email</div>
              <div className="mt-1">
                <Link className="text-(--color-gold)" href={`mailto:${site.email}`}>
                  {site.email}
                </Link>
              </div>
            </div>
            <div>
              <div className="text-white/60">Phone / WhatsApp</div>
              <div className="mt-1">{site.phones.join(" | ")}</div>
            </div>
            <div>
              <div className="text-white/60">Address</div>
              <div className="mt-1">{site.address}</div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`https://wa.me/919682697497?text=${encodeURIComponent(
                "Hi Musaib, I'm interested in a website project. Can we talk?",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)]"
            >
              WhatsApp Musaib
            </Link>
            <Link
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="tmk-btn tmk-btn--ghost inline-flex items-center justify-center rounded-full bg-white/5 px-6 py-3 font-body text-sm font-semibold text-white"
            >
              LinkedIn
            </Link>
          </div>
        </div>

        <div className="tmk-card rounded-3xl p-7">
          <div className="font-display text-xl font-semibold text-white">
            Contact form
          </div>
          <p className="mt-3 font-body text-sm text-white/70">
            Form submission (Resend) will be wired next — for now, use WhatsApp
            or email.
          </p>
          <form className="mt-6 grid gap-3">
            <input
              placeholder="Your name"
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(244,161,27,0.55)] focus:ring-4 focus:ring-[rgba(244,161,27,0.14)]"
            />
            <input
              placeholder="Email"
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(244,161,27,0.55)] focus:ring-4 focus:ring-[rgba(244,161,27,0.14)]"
            />
            <textarea
              placeholder="Message"
              rows={5}
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(244,161,27,0.55)] focus:ring-4 focus:ring-[rgba(244,161,27,0.14)]"
            />
            <button
              type="button"
              className="tmk-btn tmk-btn--solid inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-sm font-semibold text-black ring-1 ring-[rgba(244,161,27,0.35)] opacity-70"
              disabled
            >
              Send (coming soon)
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

