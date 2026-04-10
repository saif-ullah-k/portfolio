"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Keith Fonseca",
    role: "CEO, AJF Financial Group",
    text: "Saifullah handled everything we threw at him — chatbots, calling bots, GHL marketplace apps, data pipelines, audience tools. He doesn't just build features, he builds entire systems that run our operations. Incredibly fast and reliable.",
  },
  {
    name: "Anthony Mathew",
    role: "Founder, Solar Tax Pros",
    text: "We needed a way to automate IRS form generation at scale and Saifullah delivered. The PDF engine he built handles form validation, field mapping, and bulk generation flawlessly. He also built our video automation pipeline — the man ships fast.",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".testi-fade", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, stagger: 0.15, duration: 0.7, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
      });
    }, ref.current);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="py-32">
      <div className="mx-auto max-w-7xl px-8">
        <div className="testi-fade section-subtitle">Testimonials</div>
        <h2 className="testi-fade text-3xl md:text-4xl font-bold text-[--text-light] leading-tight mb-12">
          Client Feedback<span className="text-primary">.</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="testi-fade card p-8">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-[--text] leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-[--text-light]">{t.name}</div>
                  <div className="text-xs text-[--text-dim]">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
