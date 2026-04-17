"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { projects } from "@/data/projects";
import FlowDiagram, { hasFlowDiagram } from "@/components/FlowDiagram";

export default function ProjectPage() {
  const params = useParams();
  const router = useRouter();
  const project = projects.find((p) => p.id === params.id);
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg)" }}>
        <p style={{ color: "var(--text-dim)" }}>Project not found</p>
      </div>
    );
  }

  const images = project.images ?? [];
  const description = project.fullDescription || project.description;
  const hasImages = images.length > 0;
  const hasFlow = hasFlowDiagram(project.id);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <div className="mx-auto max-w-6xl px-8 pt-12 pb-8">
        <button
          onClick={() => window.location.href = "/#work"}
          className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors mb-12 cursor-pointer"
          style={{ color: "var(--text-dim)" }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to projects
        </button>

        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div>
            <p className="text-xs font-mono text-primary mb-3 uppercase tracking-widest">{project.category}</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]" style={{ color: "var(--text-light)" }}>
              {project.title}<span className="text-primary">.</span>
            </h1>
          </div>
          <div className="flex gap-3 flex-wrap">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
                View on GitHub
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Visit Live Site
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <p className="text-lg max-w-2xl mb-8" style={{ color: "var(--text)" }}>{project.tagline}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-16">
          {project.tech.map((t) => (
            <span key={t} className="text-sm px-4 py-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.04)", color: "var(--text-dim)", border: "1px solid rgba(255,255,255,0.04)" }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Hero visual — image or flow diagram */}
      <div className="mx-auto max-w-6xl px-8 mb-16">
        {hasImages ? (
          <div
            className="w-full rounded-xl overflow-hidden cursor-pointer"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            onClick={() => setLightbox(0)}
          >
            <img src={images[0]} alt={project.title} className="w-full object-cover" />
          </div>
        ) : hasFlow ? (
          <div className="rounded-xl overflow-hidden p-8" style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}>
            <div className="max-w-3xl mx-auto">
              <p className="text-xs font-mono text-primary uppercase tracking-widest mb-4">Architecture</p>
              <FlowDiagram projectId={project.id} />
            </div>
          </div>
        ) : (
          <div className={`w-full h-48 rounded-xl bg-gradient-to-r ${project.gradient} opacity-20`} />
        )}
      </div>

      {/* Description + Features */}
      <div className="mx-auto max-w-6xl px-8 mb-20">
        <div className="grid md:grid-cols-5 gap-16">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono text-primary uppercase tracking-widest mb-6">About this project</h2>
            <div className="space-y-4">
              {description.split("\n\n").map((para, i) => (
                <p key={i} className="text-base leading-relaxed" style={{ color: "var(--text)" }}>{para}</p>
              ))}
            </div>
          </div>

          {project.features && project.features.length > 0 && (
            <div className="md:col-span-2">
              <h2 className="text-xs font-mono text-primary uppercase tracking-widest mb-6">Key Features</h2>
              <ul className="space-y-3">
                {project.features.map((f, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--text)" }}>
                    <span className="text-primary mt-0.5 flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* How it works */}
      {project.features && project.features.length > 0 && (
        <div className="mx-auto max-w-6xl px-8 mb-20">
          <h2 className="text-xs font-mono text-primary uppercase tracking-widest mb-8">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.features.slice(0, 6).map((f, i) => (
              <div key={i} className="card p-6">
                <div className="text-2xl font-bold mb-3" style={{ color: "var(--border)" }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text)" }}>{f}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tech Stack */}
      <div className="mx-auto max-w-6xl px-8 mb-20">
        <h2 className="text-xs font-mono text-primary uppercase tracking-widest mb-8">Tech Stack</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {project.tech.map((t) => (
            <div key={t} className="card p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-primary font-bold text-sm" style={{ background: "rgba(72,211,8,0.1)", border: "1px solid rgba(72,211,8,0.2)" }}>
                {t.slice(0, 2).toUpperCase()}
              </div>
              <span className="text-sm font-medium" style={{ color: "var(--text-light)" }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* All screenshots */}
      {images.length > 1 && (
        <div className="mx-auto max-w-6xl px-8 mb-20">
          <h2 className="text-xs font-mono text-primary uppercase tracking-widest mb-8">Screenshots</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {images.slice(1).map((src, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                onClick={() => setLightbox(i + 1)}
              >
                <img src={src} alt={`${project.title} screenshot ${i + 2}`} className="w-full object-cover object-top" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Back link */}
      <div className="mx-auto max-w-6xl px-8 pb-20 pt-12" style={{ borderTop: "1px solid var(--border)" }}>
        <button
          onClick={() => window.location.href = "/#work"}
          className="inline-flex items-center gap-2 text-sm hover:text-primary transition-colors cursor-pointer"
          style={{ color: "var(--text-dim)" }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
          </svg>
          Back to all projects
        </button>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center z-10"
            style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
            onClick={() => setLightbox(null)}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {images.length > 1 && (
            <>
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10"
                style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
                onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + images.length) % images.length); }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10"
                style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}
                onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % images.length); }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <div className="absolute top-6 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-mono" style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)" }}>
            {lightbox + 1} / {images.length}
          </div>

          <img
            src={images[lightbox]}
            alt=""
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
