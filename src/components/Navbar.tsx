"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? "bg-[#070707]/80 backdrop-blur-xl border-b border-[--border]" : ""}`}>
      <div className="mx-auto max-w-7xl px-8 py-5 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-[--text-light]" data-hover>
          Saifullah<span className="text-primary">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["About", "Work", "Contact"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-[--text] hover:text-primary transition-colors" data-hover>{l}</a>
          ))}
          <a href="#contact" className="btn-primary text-xs py-2.5 px-5" data-hover>
            Let&apos;s Talk
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </a>
        </div>
      </div>
    </nav>
  );
}
