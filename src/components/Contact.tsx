"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".contact-fade", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
    }, ref.current);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={ref} className="py-32">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <div className="contact-fade section-subtitle">Get in Touch</div>
            <h2 className="contact-fade text-3xl md:text-4xl font-bold text-[--text-light] leading-tight mb-6">
              Have a project<span className="text-primary"> in mind?</span>
            </h2>
            <p className="contact-fade text-[--text] leading-relaxed mb-8">
              I&apos;m always open to new opportunities. Whether you need a full product built or a specific problem solved — let&apos;s talk.
            </p>
            <a href="mailto:work@saifullahk.me" className="contact-fade btn-primary" data-hover>
              Send Message
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </a>
          </div>

          {/* Right — Info */}
          <div className="contact-fade card p-8">
            <div className="space-y-6">
              {[
                { label: "Email", value: "work@saifullahk.me", icon: "far fa-envelope" },
                { label: "Location", value: "Sanghar, Sindh, Pakistan", icon: "fas fa-map-marker-alt" },
                { label: "Phone", value: "+92 341 5626619", icon: "fas fa-phone" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 pb-6 border-b border-[--border] last:border-b-0 last:pb-0">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {item.label === "Email" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />}
                      {item.label === "Location" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />}
                      {item.label === "Phone" && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />}
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-[--text-dim] mb-1">{item.label}</div>
                    <div className="text-sm text-[--text-light]">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 mt-8">
              {["GitHub", "LinkedIn", "Twitter"].map((name) => (
                <a key={name} href="#" className="w-10 h-10 rounded-lg bg-[--border] flex items-center justify-center text-[--text] hover:bg-primary hover:text-[--bg] transition-all" data-hover>
                  <span className="text-xs font-bold">{name[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
