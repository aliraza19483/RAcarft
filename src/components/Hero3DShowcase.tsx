"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";

const HERO_SCENES = [
  {
    id: "sofa",
    label: "Bespoke Sofas",
    title: "Nizam Emerald Velvet 3-Seater",
    subtitle: "Burma Teak • 40D HR Foam • Custom Monogram Cushions",
    price: "From ₹36,000",
    image: "/images/hero-sofa.jpg",
  },
  {
    id: "jhumar",
    label: "Jhumars & Lights",
    title: "Fluted Smoked Amber 3-Drop Jhumar",
    subtitle: "Spun Aged Brass • 2700K Warm Glow • Custom Ceiling Drop",
    price: "From ₹14,000",
    image: "/images/jhumar-dining.jpg",
  },
  {
    id: "lshape",
    label: "Villa Sectionals",
    title: "Deccan Ivory Bouclé L-Sectional",
    subtitle: "Tailored to Your Exact Room Dimensions • Brass Nameplate",
    price: "From ₹58,000",
    image: "/images/lshape-sofa.jpg",
  },
  {
    id: "artifact",
    label: "Brass Artifacts",
    title: "Hand-Hammered Brass & Travertine",
    subtitle: "Sand-Cast Solid Brass • Custom Housewarming Gift Plaque",
    price: "From ₹4,500",
    image: "/images/artifacts-brass.jpg",
  },
];

export default function Hero3DShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 6, y: nx * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scene = HERO_SCENES[activeIdx];

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[360px] sm:h-[480px] lg:h-[520px] rounded-3xl overflow-hidden border border-[#2E2924] bg-[#141210] shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)] transition-transform duration-200 ease-out"
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {/* Photorealistic Ken-Burns Film Frame */}
      <img
        key={scene.id}
        src={scene.image}
        alt={scene.title}
        className="w-full h-full object-cover animate-ken-burns"
      />

      {/* Luxury Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/20 to-[#0E0D0C]/45 pointer-events-none" />

      {/* Top Atelier Badge */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-[#0E0D0C]/80 border border-[#2E2924] text-[#F5EFE6] px-3.5 py-1.5 rounded-full text-xs font-medium backdrop-blur-md pointer-events-none">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF63]" />
        <span>Atelier Motion Showcase • Real Craftsmanship</span>
      </div>

      {/* Bottom Scene Info + Quick Switcher */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div
          key={`info-${scene.id}`}
          className="animate-text-reveal bg-[#0E0D0C]/85 backdrop-blur-md border border-[#2E2924] rounded-2xl p-3 sm:p-4 max-w-md"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#D4AF63]">
              {scene.label}
            </span>
            <span className="text-xs font-bold text-[#F5EFE6]">{scene.price}</span>
          </div>
          <h3 className="font-serif text-lg sm:text-2xl font-semibold text-[#F5EFE6] mt-0.5">
            {scene.title}
          </h3>
          <p className="hidden sm:block text-xs text-[#B5AA99] mt-1">{scene.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {HERO_SCENES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border transition cursor-pointer flex items-center gap-1 ${
                idx === activeIdx
                  ? "bg-[#D4AF63] text-[#0E0D0C] border-[#D4AF63] font-semibold"
                  : "bg-[#0E0D0C]/75 text-[#F5EFE6] border-[#2E2924] hover:border-[#D4AF63]"
              }`}
            >
              {item.label}
              {idx === activeIdx && <ArrowUpRight className="w-3 h-3" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
