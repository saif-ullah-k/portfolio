"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { title: "SaaS Development", desc: "Multi-tenant platforms with auth, billing, dashboards, real-time features, and AI integrations.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
  )},
  { title: "Mobile Apps", desc: "Native Android with Kotlin, Jetpack Compose, Room DB, background services, and push notifications.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
  )},
  { title: "AI & Chatbots", desc: "Conversational AI, calling bots, and lead qualification across web, WhatsApp, phone, and GHL.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
  )},
  { title: "Integrations & APIs", desc: "GoHighLevel, Stripe, Twilio, Zapier, Make.com, Safepay, OAuth 2.0, webhooks, and REST APIs.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
  )},
  { title: "Web Applications", desc: "Full-stack apps with React, Next.js, TypeScript, Tailwind — responsive, fast, and production-ready.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" /></svg>
  )},
  { title: "Backend & Databases", desc: "Node.js, Express, Python, FastAPI with PostgreSQL, MongoDB, Redis — scalable APIs and data layers.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>
  )},
  { title: "Automation & Scraping", desc: "Data pipelines, Playwright scrapers, cron schedulers, CSV processing, and workflow automations.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
  )},
  { title: "DevOps & Deployment", desc: "Docker, AWS, Vercel, CI/CD, Turborepo, Nginx — reliable infrastructure and zero-downtime deploys.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
  )},
  { title: "Payment Systems", desc: "Stripe subscriptions, Safepay checkouts, invoicing, webhooks, and end-to-end billing flows.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
  )},
  { title: "PDF & Documents", desc: "Programmatic PDF creation, IRS form filling, bulk generation, digital signatures, and report builders.", icon: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
  )},
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".about-fade", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
      gsap.fromTo(".service-card", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".services-grid", start: "top 80%", once: true },
      });
    }, ref.current);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="py-32">
      <div className="mx-auto max-w-7xl px-8">
        {/* About me */}
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          <div>
            <div className="about-fade section-subtitle">About Me</div>
            <h2 className="about-fade text-3xl md:text-4xl font-bold text-[--text-light] leading-tight mb-6">
              I build products that
              <span className="text-primary"> people actually use</span>
            </h2>
            <p className="about-fade text-[--text] leading-relaxed mb-4">
              I&apos;m Saifullah — a full-stack developer who ships entire products solo. I&apos;ve launched my own SaaS platforms (Pairfon, Agentrixo), built native mobile apps, and delivered complete systems for 30+ clients across multiple industries.
            </p>
            <p className="about-fade text-[--text] leading-relaxed">
              My stack spans React, Next.js, Node.js, Kotlin, Python, and everything in between. I don&apos;t just code — I architect, design, deploy, and iterate until the product works.
            </p>
          </div>

          {/* Terminal */}
          <div className="about-fade card p-6">
            <div className="flex items-center gap-2 mb-5">
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="font-mono text-sm space-y-2 text-[--text]">
              <p><span className="text-primary">const</span> <span className="text-cyan-400">dev</span> = {"{"}</p>
              <p className="pl-4"><span className="text-[--text-dim]">name:</span> <span className="text-[#48d308]">&quot;Saifullah&quot;</span>,</p>
              <p className="pl-4"><span className="text-[--text-dim]">role:</span> <span className="text-[#48d308]">&quot;Full-Stack Developer&quot;</span>,</p>
              <p className="pl-4"><span className="text-[--text-dim]">stack:</span> <span className="text-[#48d308]">&quot;React · Node · Kotlin · Python&quot;</span>,</p>
              <p className="pl-4"><span className="text-[--text-dim]">ownProducts:</span> <span className="text-orange-400">3</span>,</p>
              <p className="pl-4"><span className="text-[--text-dim]">clients:</span> <span className="text-orange-400">30</span>,</p>
              <p className="pl-4"><span className="text-[--text-dim]">available:</span> <span className="text-[#48d308]">true</span>,</p>
              <p>{"}"}</p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div>
          <div className="about-fade section-subtitle">What I Do</div>
          <h2 className="about-fade text-3xl md:text-4xl font-bold text-[--text-light] leading-tight mb-12">
            Services<span className="text-primary">.</span>
          </h2>

          <div className="services-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <div key={s.title} className="service-card card p-8 group hover:border-primary/40 transition-colors duration-300">
                <span className="text-4xl font-bold text-[--border] group-hover:text-primary transition-colors duration-300">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-bold text-[--text-light] mt-4 mb-3 group-hover:text-primary transition-colors duration-300">{s.title}</h3>
                <p className="text-sm text-[--text-dim] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
