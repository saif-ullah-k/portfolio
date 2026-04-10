"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const WebGLScene = dynamic(() => import("./WebGLScene"), { ssr: false });

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function CSSFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="absolute w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 animate-[floatA_12s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(circle, #48d308, transparent 70%)", top: "20%", left: "30%" }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] opacity-15 animate-[floatB_10s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(circle, #2ecc71, transparent 70%)", top: "40%", right: "20%" }}
      />
      <div
        className="absolute w-[350px] h-[350px] rounded-full blur-[100px] opacity-10 animate-[floatC_14s_ease-in-out_infinite]"
        style={{ background: "radial-gradient(circle, #1abc9c, transparent 70%)", bottom: "20%", left: "40%" }}
      />
    </div>
  );
}

export default function ParticleField() {
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    setWebgl(isWebGLAvailable());
  }, []);

  if (webgl === null) return null;

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {webgl ? <WebGLScene /> : <CSSFallback />}
    </div>
  );
}
