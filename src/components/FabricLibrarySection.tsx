"use client";

import React, { useState } from "react";
import { ShieldCheck, Sparkles, Droplets, MessageCircle, Layers, CheckCircle2 } from "lucide-react";
import { buildWhatsAppLink } from "@/data/racraftData";

interface FabricSwatch {
  name: string;
  hex: string;
}

interface FabricSpec {
  id: string;
  name: string;
  grade: string;
  gsm: string;
  martindale: string;
  highlight: string;
  bestFor: string;
  priceNote: string;
  careNote: string;
  swatches: FabricSwatch[];
}

const FABRIC_CATALOG: FabricSpec[] = [
  {
    id: "stain-guard-velvet",
    name: "Performance Stain-Guard Velvet",
    grade: "Royal Plush Grade",
    gsm: "420 GSM",
    martindale: "60,000+ Rubs",
    highlight: "Spill-Repellent & Soft Sheen",
    bestFor: "Formal drawing rooms, luxury apartments & deep-tufted Chesterfields",
    priceNote: "+₹2,500 on 3-Seater",
    careNote: "Liquid beads on surface; blot gently with damp microfiber cloth.",
    swatches: [
      { name: "Nizam Emerald", hex: "#234237" },
      { name: "Royal Burgundy", hex: "#5C2228" },
      { name: "Peacock Teal", hex: "#1B4D54" },
      { name: "Midnight Navy", hex: "#1E2D45" },
      { name: "Champagne Gold", hex: "#B99A6B" },
    ],
  },
  {
    id: "textured-boucle",
    name: "Deccan Textured Bouclé",
    grade: "Architectural Designer Weave",
    gsm: "490 GSM",
    martindale: "50,000+ Rubs",
    highlight: "3D Looped Tactile Feel",
    bestFor: "Curved lounge sofas, modern villas & statement accent chairs",
    priceNote: "+₹4,000 on 3-Seater",
    careNote: "Vacuum with soft brush attachment weekly; spot-clean with mild foam.",
    swatches: [
      { name: "Deccan Ivory", hex: "#EAE3D5" },
      { name: "Warm Oatmeal", hex: "#D6CBB8" },
      { name: "Sandstone Taupe", hex: "#A89B8C" },
      { name: "Charcoal Fleece", hex: "#3A3734" },
    ],
  },
  {
    id: "belgian-linen",
    name: "Breathable Belgian Linen Blend",
    grade: "All-Season Natural Weave",
    gsm: "380 GSM",
    martindale: "45,000+ Rubs",
    highlight: "Cool in Hyderabad Summers",
    bestFor: "Everyday family living rooms, diwans & sunlit spaces",
    priceNote: "Included in Base Price",
    careNote: "Pre-shrunk cotton-linen weave; removable cushion covers are dry-clean safe.",
    swatches: [
      { name: "Terracotta Clay", hex: "#A8573B" },
      { name: "Natural Flax", hex: "#CFC4B2" },
      { name: "Sage Olive", hex: "#63705B" },
      { name: "Slate Grey", hex: "#6E7378" },
    ],
  },
  {
    id: "saddle-suede",
    name: "Cognac Matte Saddle Suede",
    grade: "Heavy-Duty Pet & Kid Friendly",
    gsm: "460 GSM",
    martindale: "80,000+ Rubs",
    highlight: "Scratch & Claw Resistant",
    bestFor: "High-traffic family lounges, L-shape sectionals & home theatres",
    priceNote: "+₹5,500 on 3-Seater",
    careNote: "Zero-snag tight microfiber pile; wipes clean in seconds.",
    swatches: [
      { name: "Cognac Saddle", hex: "#7A4428" },
      { name: "Espresso Bark", hex: "#432F26" },
      { name: "Camel Tan", hex: "#A67B51" },
      { name: "Warm Taupe", hex: "#8B7D72" },
    ],
  },
  {
    id: "micro-chenille",
    name: "Soft-Touch Ribbed Chenille",
    grade: "Comfy Deep-Lounge Grade",
    gsm: "440 GSM",
    martindale: "55,000+ Rubs",
    highlight: "Plush & Non-Static",
    bestFor: "Pull-out sofa-cum-beds, family U-sectionals & cozy reading nooks",
    priceNote: "+₹1,800 on 3-Seater",
    careNote: "Double-backed weave resists sagging; spot-clean friendly.",
    swatches: [
      { name: "Powder Blue", hex: "#7B90A0" },
      { name: "Muted Sage", hex: "#7E8E7D" },
      { name: "Ash Grey", hex: "#8F9194" },
      { name: "Rust Amber", hex: "#B05A3A" },
    ],
  },
  {
    id: "nappa-leatherette",
    name: "Matte Nappa & Pure Leatherette",
    grade: "Commercial & Villa Easy-Clean",
    gsm: "520 GSM",
    martindale: "90,000+ Rubs",
    highlight: "100% Wipe-Clean Surface",
    bestFor: "Boutique offices, cafes, recliners & zero-maintenance living rooms",
    priceNote: "+₹3,500 on 3-Seater",
    careNote: "Anti-peel breathable PU grain; wipe with dry or slightly damp cloth.",
    swatches: [
      { name: "Stone Grey", hex: "#9E9B95" },
      { name: "Cream Ivory", hex: "#E5DEC9" },
      { name: "Saddle Brown", hex: "#6F432A" },
      { name: "Obsidian Black", hex: "#201F1E" },
    ],
  },
];

export default function FabricLibrarySection() {
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, number>>({});

  return (
    <section
      id="fabrics"
      className="py-16 sm:py-24 bg-[#141210] text-[#F5EFE6] border-t border-[#2E2924]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
              <Layers className="w-3.5 h-3.5" />
              Raw Cloth to Bespoke Upholstery
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Explore Our Upholstery Fabric Library
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B5AA99] max-w-2xl">
              Every sofa is upholstered from scratch in our Gajularamaram workshop—pick your weave, rub-count durability, and shade, or request physical fabric swatches at your Hyderabad home.
            </p>
          </div>

          <a
            href={buildWhatsAppLink(
              "Hi RA Craft! Please bring your physical fabric swatch book for a Free Home Fabric Swatch Visit in Hyderabad."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] text-xs sm:text-sm font-semibold px-5 py-3 rounded-xl transition shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            Book Free Home Swatch Visit
          </a>
        </div>

        {/* 6 Fabric Spec Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FABRIC_CATALOG.map((fabric) => {
            const activeIdx = selectedSwatches[fabric.id] ?? 0;
            const activeSwatch = fabric.swatches[activeIdx] || fabric.swatches[0];
            const waMsg = `Hi RA Craft! I want to inspect "${fabric.name}" (${activeSwatch.name} shade, ${fabric.gsm}, ${fabric.martindale}). Please share sample photos or book a swatch visit.`;

            return (
              <div
                key={fabric.id}
                className="bg-[#1A1714] border border-[#2E2924] hover:border-[#D4AF63]/60 rounded-2xl p-5 flex flex-col justify-between space-y-4 transition"
              >
                <div className="space-y-4">
                  {/* Live Color Swatch Preview Bar */}
                  <div
                    className="h-24 rounded-xl relative overflow-hidden border border-white/10 transition-colors duration-300"
                    style={{
                      backgroundColor: activeSwatch.hex,
                      backgroundImage:
                        "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 0), radial-gradient(rgba(0,0,0,0.18) 1px, transparent 0)",
                      backgroundSize: "8px 8px",
                      backgroundPosition: "0 0, 4px 4px",
                    }}
                  >
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/65 text-[10px] font-semibold text-[#F5EFE6]">
                      {fabric.grade}
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-black/70 text-[11px] font-medium text-[#D4AF63]">
                      {activeSwatch.name}
                    </span>
                  </div>

                  {/* Title & Price Note */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#F5EFE6] leading-snug">
                      {fabric.name}
                    </h3>
                    <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#24201C] text-[#D4AF63] border border-[#2E2924]">
                      {fabric.priceNote}
                    </span>
                  </div>

                  {/* Interactive Shade Dots */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#B5AA99] mr-1">Shades:</span>
                    {fabric.swatches.map((sw, idx) => (
                      <button
                        key={sw.name}
                        type="button"
                        title={sw.name}
                        aria-label={`Select ${sw.name} shade for ${fabric.name}`}
                        onClick={() =>
                          setSelectedSwatches((prev) => ({ ...prev, [fabric.id]: idx }))
                        }
                        className={`w-6 h-6 rounded-full border-2 transition cursor-pointer ${
                          activeIdx === idx
                            ? "border-[#D4AF63] scale-110"
                            : "border-white/20 hover:border-white/60"
                        }`}
                        style={{ backgroundColor: sw.hex }}
                      />
                    ))}
                  </div>

                  {/* GSM & Martindale Specs */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#141210] border border-[#2E2924]">
                      <div className="text-[10px] uppercase tracking-wider text-[#B5AA99]">
                        Fabric Weight
                      </div>
                      <div className="font-semibold text-[#F5EFE6] mt-0.5">{fabric.gsm}</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#141210] border border-[#2E2924]">
                      <div className="text-[10px] uppercase tracking-wider text-[#B5AA99]">
                        Durability
                      </div>
                      <div className="font-semibold text-[#D4AF63] mt-0.5">
                        {fabric.martindale}
                      </div>
                    </div>
                  </div>

                  {/* Highlights & Care */}
                  <div className="space-y-1.5 text-xs text-[#B5AA99]">
                    <div className="flex items-center gap-1.5 text-[#F5EFE6] font-medium">
                      <Droplets className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
                      {fabric.highlight}
                    </div>
                    <p>
                      <strong className="text-[#F5EFE6]">Best for:</strong> {fabric.bestFor}
                    </p>
                    <p className="text-[11px] text-[#B5AA99]">
                      <CheckCircle2 className="w-3 h-3 inline mr-1 text-[#25D366]" />
                      {fabric.careNote}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center gap-2">
                  <a
                    href="#visualizer"
                    className="flex-1 text-center py-2.5 px-3 rounded-xl bg-[#24201C] hover:bg-[#2E2924] border border-[#2E2924] text-xs font-semibold text-[#F5EFE6] transition"
                  >
                    <Sparkles className="w-3.5 h-3.5 inline mr-1 text-[#D4AF63]" />
                    Try in Room
                  </a>
                  <a
                    href={buildWhatsAppLink(waMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2.5 px-3 rounded-xl bg-[#D4AF63] hover:bg-[#E3C582] text-xs font-semibold text-[#0E0D0C] transition"
                  >
                    Request Swatch
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Structural Foam & Frame Guarantee Strip */}
        <div className="mt-8 rounded-2xl bg-[#1A1714] border border-[#2E2924] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#D4AF63] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#B5AA99]">
              <strong className="text-[#F5EFE6]">Inside Every RA Craft Sofa:</strong>{" "}
              Kiln-dried Burma / Nilambur Teak frame + 40-Density High-Resilience (HR) Foam + Zig-Zag Spring &amp; Elastic Webbing — backed by a 5-year structural warranty.
            </div>
          </div>
          <a
            href="#workshop"
            className="shrink-0 text-xs font-semibold text-[#D4AF63] hover:underline"
          >
            Inspect at Gajularamaram Workshop →
          </a>
        </div>
      </div>
    </section>
  );
}
