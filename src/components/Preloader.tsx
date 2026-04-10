"use client";

import { useEffect, useState } from "react";

const words = ["Hello", "مرحبا", "سلام", "Bonjour", "Hola"];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => {
        if (prev >= words.length - 1) {
          clearInterval(interval);
          setTimeout(() => { setVisible(false); setTimeout(onComplete, 500); }, 400);
          return prev;
        }
        return prev + 1;
      });
    }, 350);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070707]"
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transition: "opacity 0.5s ease",
      }}
    >
      <div className="overflow-hidden mb-8">
        <h1
          key={index}
          className="text-4xl md:text-6xl font-bold text-white"
          style={{ animation: "preloaderSlide 0.5s cubic-bezier(.7,0,.3,1) forwards" }}
        >
          {words[index]}
        </h1>
      </div>

      <div className="w-32 h-[3px] bg-[#1f1f1f] rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full"
          style={{ width: `${((index + 1) / words.length) * 100}%`, transition: "width 0.3s" }}
        />
      </div>
    </div>
  );
}
