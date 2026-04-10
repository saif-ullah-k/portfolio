"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const allSkills: { name: string; logo?: string; icon?: string }[] = [
  { name: "React", logo: "/logos/react.svg" },
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "Node.js", logo: "/logos/nodejs.svg" },
  { name: "Express", logo: "/logos/express.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "Kotlin", logo: "/logos/kotlin.svg" },
  { name: "Jetpack Compose", logo: "/logos/jetpackcompose.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "MongoDB", logo: "/logos/mongodb.svg" },
  { name: "Redis", logo: "/logos/redis.svg" },
  { name: "Supabase", logo: "/logos/supabase.svg" },
  { name: "FastAPI", logo: "/logos/fastapi.svg" },
  { name: "Docker", logo: "/logos/docker.svg" },
  { name: "AWS", logo: "/logos/aws.svg" },
  { name: "Stripe", logo: "/logos/stripe.svg" },
  { name: "GoHighLevel", icon: "📈" },
  { name: "OpenAI", logo: "/logos/openai.svg" },
  { name: "Twilio", logo: "/logos/twilio.svg" },
  { name: "Firebase", logo: "/logos/firebase.svg" },
  { name: "Zapier", logo: "/logos/zapier.svg" },
  { name: "Make.com", icon: "🔗" },
  { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg" },
  { name: "GSAP", logo: "/logos/gsap.svg" },
  { name: "Three.js", logo: "/logos/threejs.svg" },
  { name: "GraphQL", logo: "/logos/graphql.svg" },
  { name: "REST APIs", icon: "🔌" },
  { name: "OAuth 2.0", icon: "🔐" },
  { name: "WebSockets", icon: "🔄" },
  { name: "Playwright", logo: "/logos/playwright.svg" },
];

const row1 = allSkills.slice(0, 15);
const row2 = allSkills.slice(15);

function MarqueeRow({ items, reverse = false }: { items: typeof allSkills; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-3">
      <div
        className="marquee-track flex gap-4 w-max"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {doubled.map((skill, i) => (
          <span
            key={`${skill.name}-${i}`}
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-white/5 text-sm text-[--text] hover:text-accent-light hover:border-accent/30 transition-all duration-300 whitespace-nowrap bg-white/[0.02]"
            data-hover
          >
            {skill.logo ? (
              <Image src={skill.logo} alt={skill.name} width={18} height={18} className="w-[18px] h-[18px]" />
            ) : (
              <span className="text-base">{skill.icon}</span>
            )}
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-heading",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        },
      );
    }, ref.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-8 mb-12">
        <p className="skills-heading text-xs font-mono text-accent-light mb-3 tracking-[0.3em] uppercase">
          Technologies
        </p>
        <h2 className="skills-heading text-[clamp(2rem,4vw,4rem)] font-bold tracking-tight text-[--text-light] leading-[1.1]">
          Tech I work with<span className="text-accent">.</span>
        </h2>
      </div>

      <MarqueeRow items={row1} />
      <MarqueeRow items={row2} reverse />
    </section>
  );
}
