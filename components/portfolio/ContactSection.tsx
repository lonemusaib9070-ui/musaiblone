"use client";

import { Reveal } from "@/components/tmk/reveal";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Loader2, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().min(3, "Please add a subject."),
  message: z.string().min(10, "Please write a short message (10+ characters)."),
});

type FormValues = z.infer<typeof schema>;

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setSent(false);
    await new Promise((r) => setTimeout(r, 800));
    // Production-ready note: wire this to an email provider or API route.
    // For now we keep it client-only and show success instantly.
    console.log("Contact submission", values);
    setSent(true);
    reset();
  };

  return (
    <section id="contact" className="tmk-section py-16">
      <div className="container">
        <Reveal className="mb-10">
          <h2 className="font-accent text-3xl font-semibold tracking-tight text-white md:text-4xl">
            <span className="tmk-underline">Contact</span>
          </h2>
          <p className="mt-5 max-w-2xl font-body text-base text-white/75">
            Direct answer: The fastest way to start is to send your project
            goals and timeline — I’ll reply with a clear plan and estimate.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="tmk-card rounded-3xl p-6"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Name
                  </label>
                  <input
                    {...register("name")}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(34,197,94,0.55)] focus:ring-4 focus:ring-[rgba(34,197,94,0.14)]"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name ? (
                    <p className="mt-2 font-body text-xs text-[#4ADE80]">
                      {errors.name.message}
                    </p>
                  ) : null}
                </div>

                <div className="sm:col-span-1">
                  <label className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Email
                  </label>
                  <input
                    {...register("email")}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(34,197,94,0.55)] focus:ring-4 focus:ring-[rgba(34,197,94,0.14)]"
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email ? (
                    <p className="mt-2 font-body text-xs text-[#4ADE80]">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-4">
                <label className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  Subject
                </label>
                <input
                  {...register("subject")}
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(34,197,94,0.55)] focus:ring-4 focus:ring-[rgba(34,197,94,0.14)]"
                  placeholder="Website / web app / SEO"
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject ? (
                  <p className="mt-2 font-body text-xs text-[#4ADE80]">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-4">
                <label className="font-body text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                  Message
                </label>
                <textarea
                  {...register("message")}
                  className="mt-2 min-h-[140px] w-full resize-y rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(34,197,94,0.55)] focus:ring-4 focus:ring-[rgba(34,197,94,0.14)]"
                  placeholder="Tell me what you want to build, who it's for, and your timeline."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? (
                  <p className="mt-2 font-body text-xs text-[#4ADE80]">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="tmk-btn tmk-btn--solid inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-body text-sm font-semibold text-white ring-1 ring-[rgba(34,197,94,0.35)] disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>

                {sent ? (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(34,197,94,0.35)] bg-[rgba(34,197,94,0.12)] px-4 py-2 font-body text-xs font-semibold text-[#4ADE80]">
                    Message sent. I&apos;ll reply soon.
                  </div>
                ) : null}
              </div>
            </form>
          </Reveal>

          <Reveal>
            <div className="space-y-4">
              <div className="tmk-card rounded-3xl p-6">
                <div className="font-display text-lg font-semibold text-white">
                  Contact details
                </div>
                <div className="mt-4 space-y-3 font-body text-sm text-white/75">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-[#4ADE80]" aria-hidden />
                    <a className="hover:text-white" href="mailto:danish@example.com">
                      danish@example.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-[#4ADE80]" aria-hidden />
                    <span>Kashmir — Srinagar / Anantnag</span>
                  </div>
                </div>
              </div>

              <div className="tmk-card overflow-hidden rounded-3xl">
                <div className="h-64 bg-black/30">
                  <iframe
                    title="Kashmir location map"
                    className="h-full w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=Srinagar%2C%20Jammu%20and%20Kashmir&output=embed"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

