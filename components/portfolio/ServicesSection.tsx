"use client";

import { Code2, Layout, LineChart, Server, Sparkles, Workflow } from "lucide-react";
import { Reveal } from "@/components/tmk/reveal";

const services = [
  {
    title: "Web Development",
    desc: "Full-stack development for fast, scalable business websites and web apps.",
    Icon: Code2,
  },
  {
    title: "Web Design",
    desc: "Clean UI/UX design with premium typography and conversion-focused layouts.",
    Icon: Layout,
  },
  {
    title: "SEO Optimization",
    desc: "SEO + on-page structure built for Kashmir searches and long-tail queries.",
    Icon: LineChart,
  },
  {
    title: "Software Application Development",
    desc: "Custom software applications tailored to your workflow and users.",
    Icon: Workflow,
  },
  {
    title: "Full Stack Development",
    desc: "Frontend + backend with modern tooling, testing, and deployment readiness.",
    Icon: Sparkles,
  },
  {
    title: "Server Management",
    desc: "Hosting, deployments, performance tuning, SSL, and monitoring support.",
    Icon: Server,
  },
] as const;

export function ServicesSection() {
  return (
    <section id="services" className="tmk-section py-16">
      <div className="container">
        <Reveal className="mb-10">
          <div className="font-body text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
            Quick facts
          </div>
          <h2 className="mt-3 font-accent text-3xl font-semibold tracking-tight text-white md:text-4xl">
            <span className="tmk-underline">Services</span>
          </h2>
          <p className="mt-5 max-w-2xl font-body text-base text-white/75">
            I help Kashmir-based businesses launch modern websites and apps that
            load fast, rank well, and feel premium on mobile.
          </p>
          <p className="mt-3 font-body text-sm text-white/70">
            Direct answer: If you need a{" "}
            <span className="text-(--color-gold)">web developer in Kashmir</span>,
            I can design, build, deploy, and optimize your product end-to-end.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <article className="tmk-card tmk-hoverlift rounded-3xl p-6">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-(--color-gold)">
                  <s.Icon className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/75">
                  {s.desc}
                </p>
                <div className="mt-5 h-1.5 w-16 rounded-full bg-linear-to-r from-(--color-gold) to-(--color-rose)" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

