"use client";

import React, { useEffect, useState } from "react";

const STATUS_LINES = [
  "Selecting Seasoned Burma Teak & Brass",
  "Calibrating Interactive 3D Studio",
  "Entering RA Craft Atelier",
];

export default function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => setHidden(true), 750);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  if (hidden) return null;

  const statusText =
    progress < 38
      ? STATUS_LINES[0]
      : progress < 78
        ? STATUS_LINES[1]
        : STATUS_LINES[2];

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${exiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
        }`}
      style={{
        backgroundColor: "#0E0D0C",
        backgroundImage:
          "radial-gradient(circle at 50% 45%, rgba(212, 175, 99, 0.16) 0%, rgba(14, 13, 12, 0.96) 55%, #080706 100%)",
      }}
    >
      {/* Split Architectural Curtains */}
      <div
        className={`absolute inset-y-0 left-0 w-1/2 bg-[#0E0D0C] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${exiting ? "-translate-x-full border-r border-[#D4AF63]/30" : "translate-x-0"
          }`}
      />
      <div
        className={`absolute inset-y-0 right-0 w-1/2 bg-[#0E0D0C] transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${exiting ? "translate-x-full border-l border-[#D4AF63]/30" : "translate-x-0"
          }`}
      />

      {/* Center Luxury Crest & Reveal */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full">
        {/* Animated Architectural Brass Crest */}
        <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[#D4AF63]/10 blur-xl animate-pulse" />
          <svg
            viewBox="0 0 100 100"
            className="w-24 h-24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="#D4AF63"
              strokeWidth="1.5"
              className="animate-draw-crest"
            />
            <polygon
              points="50,14 78,50 50,86 22,50"
              stroke="#D4AF63"
              strokeWidth="1.2"
              strokeOpacity="0.65"
              className="animate-draw-crest"
            />
            <text
              x="50"
              y="57"
              textAnchor="middle"
              fill="#F5EFE6"
              fontFamily="Georgia, serif"
              fontSize="24"
              fontWeight="600"
            >
              RA
            </text>
          </svg>
        </div>

        {/* Shimmering Brand Name */}
        <h1 className="animate-splash-title font-serif text-5xl sm:text-6xl font-bold text-gold-shimmer">
          RA Craft
        </h1>

        <p className="mt-3 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#B5AA99]">
          Telangana Bespoke 3D Atelier
        </p>

        {/* Craft Progress Bar */}
        <div className="mt-10 w-full max-w-xs space-y-2.5">
          <div className="h-[2px] w-full bg-[#24201C] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#B8864B] via-[#F5EFE6] to-[#D4AF63] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#B5AA99]">
            <span className="truncate">{statusText}</span>
            <span className="font-mono text-[#D4AF63]">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
