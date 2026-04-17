"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects, categories } from "@/data/projects";
import type { Project } from "@/data/projects";
import FlowDiagram, { hasFlowDiagram } from "./FlowDiagram";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  CSS mockup fallback                                               */
/* ------------------------------------------------------------------ */

function MockupVisual({ project }: { project: Project }) {
  const c = project.accentColor;
  return (
    <div className="w-full aspect-[16/10] rounded-lg overflow-hidden" style={{ background: "linear-gradient(180deg, #1a1a2e 0%, #13132a 100%)" }}>
      <div className="flex items-center gap-1.5 px-3 py-2 bg-black/30">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-3 flex gap-2 h-[calc(100%-28px)]">
        <div className="hidden sm:flex flex-col gap-1.5 w-12 rounded-md p-1.5" style={{ background: `${c}12` }}>
          {[1, 0, 0, 0].map((a, i) => (
            <div key={i} className="h-1.5 rounded-full" style={{ background: a ? c : "rgba(255,255,255,0.05)", opacity: a ? 0.7 : 1 }} />
          ))}
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <div className="flex gap-1.5">
            {[c, `${c}99`, `${c}66`].map((cl, i) => (
              <div key={i} className="flex-1 rounded p-1.5" style={{ background: `${cl}10` }}>
                <div className="h-1 w-5 rounded-full mb-1" style={{ background: cl, opacity: 0.4 }} />
                <div className="h-2.5 w-8 rounded-full" style={{ background: cl, opacity: 0.6 }} />
              </div>
            ))}
          </div>
          <div className="flex-1 flex items-end gap-0.5 px-0.5 pb-0.5">
            {[65, 45, 80, 55, 70, 40, 90, 60, 75, 50].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: c, opacity: 0.2 + (i % 3) * 0.15 }} />
            ))}
          </div>
          <div className="flex flex-col gap-1">
            {[0.6, 0.4, 0.3].map((o, i) => (
              <div key={i} className="flex gap-1.5 items-center">
                <div className="h-1 w-3 rounded-full" style={{ background: c, opacity: o }} />
                <div className="h-1 flex-1 rounded-full bg-white/[0.04]" />
                <div className="h-1 w-6 rounded-full bg-white/[0.04]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Project Card                                                      */
/* ------------------------------------------------------------------ */

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const hasImages = project.images && project.images.length > 0;
  const heroImage = hasImages ? project.images![0] : null;
  const imageCount = project.images?.length ?? 0;

  return (
    <div
      onClick={onClick}
      className="project-card card rounded-xl overflow-hidden group cursor-pointer relative z-20 flex flex-col h-full"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onClick(); }}
    >
      <div className={`h-[2px] bg-gradient-to-r ${project.gradient}`} />

      {/* Visual */}
      <div className="p-5 pb-0 relative">
        {heroImage ? (
          <div className="w-full aspect-[16/10] rounded-lg overflow-hidden border border-white/[0.04]">
            <img
              src={heroImage}
              alt={project.title}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
            {imageCount > 1 && (
              <div className="absolute top-7 right-7 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[10px] text-white/80 font-mono flex items-center gap-1.5">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {imageCount}
              </div>
            )}
          </div>
        ) : hasFlowDiagram(project.id) ? (
          <FlowDiagram projectId={project.id} />
        ) : (
          <MockupVisual project={project} />
        )}
      </div>

      {/* Info — flex-1 pushes arrow to bottom */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[10px] font-mono text-primary uppercase tracking-wider">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-white/5 text-white/70 border border-white/10 flex items-center gap-1">
                <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
                CODE
              </span>
            )}
            {project.liveUrl && (
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                LIVE
              </span>
            )}
          </div>
        </div>

        <h3 className="text-xl font-bold text-[--text-light] mb-1 group-hover:text-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-sm text-[--text-dim] mb-3">{project.tagline}</p>
        <p className="text-sm text-[--text] leading-relaxed mb-5">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] text-[--text-dim] border border-white/[0.04]">
              {t}
            </span>
          ))}
        </div>

        {/* Spacer pushes arrow to bottom */}
        <div className="flex-1" />

        {/* Open button — always at bottom */}
        <div className="flex items-center justify-between pt-5 border-t border-[--border]">
          <span className="text-sm text-[--text-dim] group-hover:text-primary transition-colors">View Details</span>
          <div className="w-10 h-10 rounded-full border border-[--border] flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
            <svg className="w-4 h-4 text-[--text-dim] group-hover:text-[--bg] transition-colors -rotate-45 group-hover:rotate-0 duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Projects Section                                                  */
/* ------------------------------------------------------------------ */

export default function Projects() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-heading",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
        },
      );
    }, sectionRef.current);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    gsap.fromTo(
      gridRef.current.children,
      { opacity: 0, y: 50, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.06, duration: 0.6, ease: "power3.out" },
    );
  }, [active]);

  return (
    <>
      <section id="work" ref={sectionRef} className="py-40 relative">
        <div className="absolute top-1/3 -left-64 w-[600px] h-[600px] bg-blue-600/[0.03] rounded-full blur-[200px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-64 w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[200px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="projects-heading text-xs font-mono text-accent-light mb-4 tracking-[0.3em] uppercase">
                Selected Work
              </p>
              <h2 className="projects-heading text-[clamp(2rem,4.5vw,4.5rem)] font-bold tracking-tight text-[--text-light] leading-[1.05]">
                Featured Projects<span className="text-accent">.</span>
              </h2>
            </div>
            <p className="projects-heading text-sm text-[--text-dim] max-w-sm md:text-right">
              {projects.length} projects across SaaS, AI, mobile apps,
              and third-party integrations.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-sm px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  active === cat
                    ? "bg-white text-black border-white font-medium"
                    : "bg-transparent text-[--text-dim] border-white/8 hover:text-[--text-light] hover:border-white/20"
                }`}
                data-hover
              >
                {cat}
              </button>
            ))}
          </div>

          <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} onClick={() => { window.location.href = `/project/${project.id}`; }} />
            ))}
          </div>
        </div>
      </section>

    </>
  );
}
