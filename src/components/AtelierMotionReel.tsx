"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Sparkles, MessageCircle, Box } from "lucide-react";
import { ProductCategory, buildWhatsAppLink } from "@/data/racraftData";

interface ReelChapter {
  id: string;
  chapter: string;
  title: string;
  subtitle: string;
  image: string;
  category: ProductCategory;
  hotspotX: number;
  hotspotY: number;
  hotspotLabel: string;
  hotspotPrice: string;
}

const REEL_CHAPTERS: ReelChapter[] = [
  {
    id: "scene-1",
    chapter: "01 / Real Finished Craft",
    title: "Curved Bouclé & Brushed Brass",
    subtitle: "Hand-upholstered curved lounge with integrated brass side trays — crafted in Hyderabad.",
    image: "/images/real/sofa/sofa-12.jpg",
    category: "sofa",
    hotspotX: 52,
    hotspotY: 60,
    hotspotLabel: "Atelier Curved Bouclé",
    hotspotPrice: "₹59,000 – ₹76,000",
  },
  {
    id: "scene-2",
    chapter: "02 / Warm Lighting & Dining",
    title: "2700K Smoked Glass & Teak Inlay",
    subtitle: "Hand-blown jhumars scaled to your ceiling height over solid brass-inlaid dining tables.",
    image: "/images/jhumar-dining.jpg",
    category: "jhumar",
    hotspotX: 49,
    hotspotY: 28,
    hotspotLabel: "3-Drop Amber Jhumar",
    hotspotPrice: "₹14,500 – ₹21,000",
  },
  {
    id: "scene-3",
    chapter: "03 / Villa Sectionals",
    title: "Sized to Your Exact Floorplan",
    subtitle: "Real Hyderabad client-site L-shape sectional with turned teak legs and stain-guard upholstery.",
    image: "/images/real/sofa/sofa-01.jpg",
    category: "sofa",
    hotspotX: 46,
    hotspotY: 62,
    hotspotLabel: "Gajularamaram L-Shape",
    hotspotPrice: "₹56,000 – ₹74,000",
  },
  {
    id: "scene-4",
    chapter: "04 / Sculptural Accents",
    title: "Sand-Cast Brass & Travertine",
    subtitle: "Gallery-grade handcrafted artifacts for consoles, foyers, and bespoke gifting.",
    image: "/images/artifacts-brass.jpg",
    category: "artifact",
    hotspotX: 50,
    hotspotY: 50,
    hotspotLabel: "Hammered Brass Trio",
    hotspotPrice: "₹4,800 – ₹9,500",
  },
  {
    id: "scene-5",
    chapter: "05 / Hyderabad Workshop",
    title: "Built by Master Karigars",
    subtitle: "Actual Gajularamaram workshop floor — 40D HR foam & solid wood frames shared live on WhatsApp.",
    image: "/images/real/workshop/workshop-02.jpg",
    category: "sofa",
    hotspotX: 52,
    hotspotY: 56,
    hotspotLabel: "Live Workshop Updates",
    hotspotPrice: "Book Swatch Visit",
  },
];

interface AtelierMotionReelProps {
  onSelectFor3D: (category: ProductCategory) => void;
}

export default function AtelierMotionReel({ onSelectFor3D }: AtelierMotionReelProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [showHotspotCard, setShowHotspotCard] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % REEL_CHAPTERS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = REEL_CHAPTERS[activeIdx];

  const handleCustomizeFromReel = () => {
    onSelectFor3D(current.category);
    const el = document.getElementById("studio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const whatsappReelMsg = `Hi racraft! I was watching your Atelier Showcase Reel ("${current.hotspotLabel}" — ${current.hotspotPrice}) and would like exact customization details for my Telangana home.`;

  return (
    <section id="reel" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Atelier Film
          </span>
          <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-[#F5EFE6]">
            From Our Hyderabad Workshop to Your Living Space
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev - 1 + REEL_CHAPTERS.length) % REEL_CHAPTERS.length)}
            className="p-2 rounded-full bg-[#171513] border border-[#2E2924] hover:border-[#D4AF63] text-[#F5EFE6] transition cursor-pointer"
            aria-label="Previous Scene"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIdx((prev) => (prev + 1) % REEL_CHAPTERS.length)}
            className="p-2 rounded-full bg-[#171513] border border-[#2E2924] hover:border-[#D4AF63] text-[#F5EFE6] transition cursor-pointer"
            aria-label="Next Scene"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Widescreen Interactive Motion Frame */}
      <div className="relative w-full h-[380px] sm:h-[500px] lg:h-[540px] rounded-3xl overflow-hidden border border-[#2E2924] bg-[#0E0D0C] shadow-2xl">
        {/* Ken Burns Motion Image */}
        <img
          key={current.id}
          src={current.image}
          alt={current.title}
          className="w-full h-full object-cover animate-ken-burns"
        />

        {/* Cinema Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C] via-[#0E0D0C]/20 to-[#0E0D0C]/40 pointer-events-none" />

        {/* Interactive Hotspot Pin */}
        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${current.hotspotX}%`, top: `${current.hotspotY}%` }}
        >
          <button
            type="button"
            onClick={() => {
              setShowHotspotCard((prev) => !prev);
            }}
            className="relative flex items-center justify-center w-9 h-9 rounded-full bg-[#D4AF63] text-[#0E0D0C] shadow-[0_0_25px_rgba(212,175,99,0.8)] cursor-pointer hover:scale-110 transition"
            title="Inspect Piece"
          >
            <span className="absolute inset-0 rounded-full bg-[#D4AF63] animate-ping opacity-40" />
            <Sparkles className="w-4 h-4 relative z-10" />
          </button>

          {showHotspotCard && (
            <div className="mt-2.5 w-60 bg-[#0E0D0C]/90 backdrop-blur-md border border-[#D4AF63]/40 rounded-2xl p-3.5 shadow-2xl text-left">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF63]">
                Featured in Scene
              </div>
              <div className="text-sm font-serif font-semibold text-[#F5EFE6] mt-0.5">
                {current.hotspotLabel}
              </div>
              <div className="text-xs font-bold text-[#D4AF63] mt-0.5">{current.hotspotPrice}</div>
              <div className="mt-2.5 flex gap-2">
                <button
                  type="button"
                  onClick={handleCustomizeFromReel}
                  className="flex-1 flex items-center justify-center gap-1 bg-[#1F1C19] hover:bg-[#2A2520] border border-[#2E2924] text-[11px] font-semibold text-[#F5EFE6] py-1.5 rounded-lg cursor-pointer"
                >
                  <Box className="w-3 h-3 text-[#D4AF63]" />
                  3D Studio
                </button>
                <a
                  href={buildWhatsAppLink(whatsappReelMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-1 bg-[#D4AF63] hover:bg-[#E3C582] text-[11px] font-semibold text-[#0E0D0C] py-1.5 rounded-lg"
                >
                  <MessageCircle className="w-3 h-3" />
                  Enquire
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Caption & Chapter Scrubber */}
        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4 z-10">
          <div key={`caption-${current.id}`} className="max-w-xl animate-text-reveal">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF63]">
              {current.chapter}
            </span>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6]">
              {current.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#B5AA99]">{current.subtitle}</p>
          </div>

          {/* Chapter Progress Dots */}
          <div className="flex items-center gap-2">
            {REEL_CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIdx
                    ? "w-10 bg-[#D4AF63]"
                    : "w-4 bg-white/25 hover:bg-white/50"
                }`}
                aria-label={`Jump to ${ch.chapter}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
