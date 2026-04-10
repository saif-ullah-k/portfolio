"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay: 0.3 });
      tl.fromTo(".hero-tag", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(".hero-name", { y: 80, clipPath: "inset(100% 0 0 0)" }, { y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.2 }, "-=0.3")
        .fromTo(".hero-role", { y: 60, clipPath: "inset(100% 0 0 0)" }, { y: 0, clipPath: "inset(0% 0 0 0)", duration: 1 }, "-=0.6")
        .fromTo(".hero-desc", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
        .fromTo(".hero-btn", { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
        .fromTo(".hero-photo", { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.4)" }, "-=0.8")
        .fromTo(".hero-stats", { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.7 }, "-=0.5");
    }, ref.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden flex items-center">
      {/* Background glow — no 3D, just CSS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.04] rounded-full blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-8 w-full py-32">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Left — Text */}
          <div className="md:col-span-4 relative z-10">
            <p className="hero-tag text-[--text-dim] text-lg italic mb-2 opacity-0">Hello, i&apos;m</p>

            <div className="overflow-hidden mb-1">
              <h1 className="hero-name text-[clamp(2.5rem,5vw,4rem)] font-bold text-primary leading-[1.1]">
                Saifullah
              </h1>
            </div>

            <div className="overflow-hidden mb-6">
              <h2 className="hero-role text-[clamp(2rem,4vw,3rem)] font-bold text-[--text-light] leading-[1.1]">
                Full-Stack Developer
              </h2>
            </div>

            <p className="hero-desc text-[--text] leading-relaxed max-w-sm mb-8 opacity-0">
              I build and ship SaaS platforms, mobile apps, AI chatbots, and complex integrations — from idea to production, solo.
            </p>

            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="hero-btn btn-primary opacity-0">
                Hire Me
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
              <a href="#work" className="hero-btn btn-outline opacity-0">
                View Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </a>
            </div>
          </div>

          {/* Center — Profile photo */}
          <div className="md:col-span-4 flex justify-center relative">
            <div className="hero-photo relative opacity-0">
              <div className="absolute -right-6 top-1/4 w-48 h-48 rounded-full bg-primary/80 blur-sm z-0 pointer-events-none" />
              <div className="absolute -right-4 top-1/3 w-40 h-56 rounded-full bg-primary/60 z-0 pointer-events-none" />
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-[--border] z-10 bg-[--bg-card]">
                <img src="/profile.png" alt="Saifullah" className="w-full h-full object-cover object-top" />
              </div>
            </div>
          </div>

          {/* Right — Stats */}
          <div className="md:col-span-4 flex md:justify-end">
            <div className="hero-stats card p-8 w-full max-w-[250px] opacity-0">
              {[
                { value: "16+", label: "Projects Built" },
                { value: "30+", label: "Happy Clients" },
                { value: "99%", label: "Client Satisfaction" },
              ].map((stat, i) => (
                <div key={stat.label} className={`py-5 ${i < 2 ? "border-b border-[--border]" : ""}`}>
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-[--text-dim] mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
