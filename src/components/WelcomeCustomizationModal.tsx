"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, Upload, Palette, Ruler, X, ArrowRight, Layers } from "lucide-react";

const SESSION_KEY = "racraft_welcome_seen_v1";

export default function WelcomeCustomizationModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // Ignore storage restrictions
    }

    const timer = setTimeout(() => {
      setOpen(true);
    }, 3300);

    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
  };

  const goToSection = (id: string) => {
    dismiss();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 120);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-custom-title"
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#141210] border border-[#D4AF63]/50 shadow-[0_24px_80px_rgba(0,0,0,0.75)] overflow-hidden text-[#F5EFE6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle Gold Top Accent Bar */}
        <div className="h-1 w-full bg-gradient-to-r from-[#9A6B2F] via-[#D4AF63] to-[#9A6B2F]" />

        <button
          type="button"
          onClick={dismiss}
          aria-label="Close greeting"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1F1C19] hover:bg-[#2E2924] border border-[#2E2924] text-[#B5AA99] hover:text-[#F5EFE6] flex items-center justify-center transition cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1F1C19] border border-[#D4AF63]/40 text-[11px] font-semibold uppercase tracking-wider text-[#D4AF63]">
            <Sparkles className="w-3.5 h-3.5" />
            Namaste Telangana • Welcome to RA Craft
          </div>

          <div>
            <h2
              id="welcome-custom-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5EFE6] leading-tight"
            >
              Our Core Craft:{" "}
              <span className="text-[#D4AF63] italic">
                100% Custom-Built Furniture
              </span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#B5AA99] leading-relaxed">
              No off-the-shelf compromises — preview your room live with custom fabrics, colors, sizing, and monogramming, handcrafted directly at our Hyderabad workshop.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#1A1714] border border-[#2E2924]">
              <span className="w-8 h-8 rounded-xl bg-[#D4AF63]/15 text-[#D4AF63] flex items-center justify-center shrink-0">
                <Upload className="w-4 h-4" />
              </span>
              <div>
                <div className="text-xs font-semibold text-[#F5EFE6]">
                  1. Upload Your Room Photo
                </div>
                <div className="text-[11px] text-[#B5AA99]">
                  Preview how our bespoke Sofas, Center Tables, and Jhumars fit inside your actual space using the AI Room Visualizer.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#1A1714] border border-[#2E2924]">
              <span className="w-8 h-8 rounded-xl bg-[#D4AF63]/15 text-[#D4AF63] flex items-center justify-center shrink-0">
                <Palette className="w-4 h-4" />
              </span>
              <div>
                <div className="text-xs font-semibold text-[#F5EFE6]">
                  2. Customize Fabric, Color &amp; Name Monogram
                </div>
                <div className="text-[11px] text-[#B5AA99]">
                  Switch between Velvet, Bouclé &amp; Suede shades, choose L-Shape or Curved layouts, and embroider your name on cushions.
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 rounded-2xl bg-[#1A1714] border border-[#2E2924]">
              <span className="w-8 h-8 rounded-xl bg-[#D4AF63]/15 text-[#D4AF63] flex items-center justify-center shrink-0">
                <Ruler className="w-4 h-4" />
              </span>
              <div>
                <div className="text-xs font-semibold text-[#F5EFE6]">
                  3. Exact Room Sizing &amp; Live Workshop Updates
                </div>
                <div className="text-[11px] text-[#B5AA99]">
                  Built with Burma Teak &amp; 40D HR Foam at Gajularamaram — delivered across Telangana with live WhatsApp progress photos.
                </div>
              </div>
            </div>
          </div>

          <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => goToSection("visualizer")}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl transition cursor-pointer shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              Upload Room &amp; Customize
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => goToSection("catalog")}
              className="inline-flex items-center justify-center gap-1.5 bg-[#1F1C19] hover:bg-[#2A2622] border border-[#2E2924] text-[#F5EFE6] font-medium text-xs px-4 py-3 rounded-xl transition cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#D4AF63]" />
              Browse 78+ Builds
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
