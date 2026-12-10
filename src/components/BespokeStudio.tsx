"use client";

import React, { useState } from "react";
import { MessageCircle, ShieldCheck, Clock, Sparkles, Check, Camera, Box } from "lucide-react";
import Product3DViewer from "./Product3DViewer";
import {
  CATEGORIES,
  ProductCategory,
  buildWhatsAppLink,
} from "@/data/racraftData";

const CATEGORY_PHOTOS: Record<ProductCategory, string> = {
  sofa: "/images/hero-sofa.jpg",
  jhumar: "/images/crops/jhumar-3drop.jpg",
  dining: "/images/crops/teak-dining-6s.jpg",
  artifact: "/images/crops/hammered-brass-trio.jpg",
};

interface BespokeStudioProps {
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
}

export default function BespokeStudio({
  selectedCategory,
  onSelectCategory,
}: BespokeStudioProps) {
  const spec = CATEGORIES[selectedCategory];

  const [configIdx, setConfigIdx] = useState(0);
  const [materialIdx, setMaterialIdx] = useState(0);
  const [personalIdx, setPersonalIdx] = useState(0);
  const [monogramText, setMonogramText] = useState("SHARMA");
  const [viewMode, setViewMode] = useState<"photo" | "3d">("photo");

  const activeConfig = spec.configs[configIdx] ?? spec.configs[0];
  const activeMaterial = spec.materials[materialIdx] ?? spec.materials[0];
  const activePersonal = spec.personalizations[personalIdx] ?? spec.personalizations[0];

  const handleCategorySwitch = (cat: ProductCategory) => {
    onSelectCategory(cat);
    setConfigIdx(0);
    setMaterialIdx(0);
    setPersonalIdx(0);
  };

  const estMin =
    spec.basePriceMin +
    activeConfig.priceDelta +
    activeMaterial.priceDelta +
    activePersonal.priceDelta;
  const estMax =
    spec.basePriceMax +
    activeConfig.priceDelta +
    activeMaterial.priceDelta +
    activePersonal.priceDelta;

  const needsMonogramInput =
    activePersonal.id === "monogram-cushion" ||
    activePersonal.id === "brass-plate" ||
    activePersonal.id === "edge-engrave" ||
    activePersonal.id === "base-plaque";

  const getStudioPhoto = (): string => {
    if (selectedCategory === "sofa") {
      if (activeConfig.id === "l-shape") return "/images/lshape-sofa.jpg";
      if (activeConfig.id === "curved") return "/images/curved-sofa.jpg";
      return CATEGORY_PHOTOS.sofa;
    }
    if (selectedCategory === "jhumar") {
      if (activeConfig.id === "5-tier") return "/images/grand-jhumar.jpg";
      if (activeConfig.id === "linear-bar") return "/images/crops/linear-dining-light.jpg";
      return CATEGORY_PHOTOS.jhumar;
    }
    if (selectedCategory === "dining") {
      if (activeConfig.id === "8-seater") return "/images/marble-dining.jpg";
      if (activeConfig.id === "round-4") return "/images/crops/travertine-bistro-table.jpg";
      return CATEGORY_PHOTOS.dining;
    }
    if (selectedCategory === "artifact") {
      if (activeConfig.id === "foyer-tall") return "/images/crops/brass-arch-sculpture.jpg";
      if (activeConfig.id === "dining-center") return "/images/crops/travertine-pedestal-bowl.jpg";
      return CATEGORY_PHOTOS.artifact;
    }
    return CATEGORY_PHOTOS[selectedCategory];
  };

  const previewPhoto = getStudioPhoto();

  const whatsappMsg = `Hi racraft team! I customized a piece in your Bespoke Studio:\n• Category: ${spec.name}\n• Configuration: ${activeConfig.label} (${activeConfig.dimensions})\n• Material/Finish: ${activeMaterial.name}\n• Personalization: ${activePersonal.label}${
    needsMonogramInput ? ` (Text: "${monogramText || "RC"}")` : ""
  }\n• Estimated Budget: ₹${estMin.toLocaleString("en-IN")} – ₹${estMax.toLocaleString("en-IN")}\n\nPlease share exact pricing, fabric/finish swatches & Telangana delivery timeline.`;

  return (
    <section id="studio" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
            <Sparkles className="w-3.5 h-3.5" />
            Bespoke Customization Studio
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Tailor Your Piece &amp; Preview Live
          </h2>
          <p className="mt-2 text-[#B5AA99] max-w-2xl text-sm sm:text-base">
            Switch configurations, preview fabric &amp; brass swatches, add subtle monogramming, or check the optional 3D Size View before we craft it in Telangana.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(CATEGORIES) as ProductCategory[]).map((catKey) => {
            const cat = CATEGORIES[catKey];
            const active = selectedCategory === catKey;
            return (
              <button
                key={catKey}
                type="button"
                onClick={() => handleCategorySwitch(catKey)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#D4AF63] text-[#0E0D0C] font-semibold shadow-sm"
                    : "bg-[#171513] text-[#B5AA99] border border-[#2E2924] hover:border-[#D4AF63] hover:text-[#F5EFE6]"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Photorealistic Interactive Preview + Optional 3D Size View Tab */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-[#171513] border border-[#2E2924] p-1">
              <button
                type="button"
                onClick={() => setViewMode("photo")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  viewMode === "photo"
                    ? "bg-[#D4AF63] text-[#0E0D0C]"
                    : "text-[#B5AA99] hover:text-[#F5EFE6]"
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                Real Editorial Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode("3d")}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  viewMode === "3d"
                    ? "bg-[#D4AF63] text-[#0E0D0C]"
                    : "text-[#B5AA99] hover:text-[#F5EFE6]"
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                3D Size View
              </button>
            </div>
            <span className="text-xs text-[#B5AA99] hidden sm:inline">
              {activeConfig.dimensions}
            </span>
          </div>

          {viewMode === "3d" ? (
            <Product3DViewer
              category={selectedCategory}
              configId={activeConfig.id}
              materialHex={activeMaterial.hex}
              roughness={activeMaterial.roughness}
              metalness={activeMaterial.metalness}
              personalizationId={activePersonal.id}
              monogramText={monogramText}
            />
          ) : (
            <div className="relative w-full h-[380px] sm:h-[460px] rounded-2xl overflow-hidden border border-[#2E2924] bg-[#141210] shadow-2xl">
              <img
                src={previewPhoto}
                alt={spec.name}
                className="w-full h-full object-cover transition duration-500"
              />
              <div
                className="absolute inset-0 pointer-events-none mix-blend-soft-light opacity-30 transition-colors duration-300"
                style={{ backgroundColor: activeMaterial.hex }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 via-transparent to-[#0E0D0C]/30 pointer-events-none" />

              {/* Live Selected Swatch Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2.5 bg-[#0E0D0C]/85 backdrop-blur-md border border-[#2E2924] px-3.5 py-2 rounded-xl">
                <span
                  className="w-5 h-5 rounded-full border border-white/30 shrink-0"
                  style={{ backgroundColor: activeMaterial.hex }}
                />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-[#D4AF63] font-semibold">
                    Selected Finish
                  </div>
                  <div className="text-xs font-medium text-[#F5EFE6]">{activeMaterial.name}</div>
                </div>
              </div>

              {/* Live Monogram / Brass Nameplate Preview Card */}
              {needsMonogramInput && (
                <div className="absolute bottom-4 right-4 bg-[#171513]/95 backdrop-blur-md border border-[#D4AF63]/60 rounded-xl px-4 py-3 shadow-xl text-center">
                  <div className="text-[10px] uppercase tracking-widest text-[#D4AF63] font-semibold">
                    {activePersonal.id === "monogram-cushion"
                      ? "Cushion Embroidery Preview"
                      : "Engraved Brass Tag Preview"}
                  </div>
                  <div
                    className={`mt-1.5 px-4 py-1.5 rounded border font-serif text-lg font-bold tracking-[0.22em] uppercase ${
                      activePersonal.id === "monogram-cushion"
                        ? "bg-[#F3EDE2] text-[#1A1816] border-[#B8864B]"
                        : "bg-gradient-to-r from-[#B8864B] via-[#E3C582] to-[#B8864B] text-[#1A1816] border-[#6B4F19]"
                    }`}
                  >
                    {(monogramText.trim() || "RC").toUpperCase()}
                  </div>
                </div>
              )}

              {/* Bottom Left Spec */}
              <div className="absolute bottom-4 left-4 text-xs text-[#F5EFE6]">
                <div className="font-serif text-xl font-semibold">{activeConfig.label}</div>
                <div className="text-[#B5AA99]">{activeConfig.dimensions}</div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#171513] border border-[#2E2924] rounded-xl px-4 py-3 text-xs sm:text-sm text-[#B5AA99]">
            <span className="flex items-center gap-2 font-medium text-[#F5EFE6]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF63]" />
              {spec.craftSpec}
            </span>
            <span className="flex items-center gap-1.5 text-[#D4AF63] font-semibold">
              <Clock className="w-4 h-4" />
              Made-to-Order: {activeConfig.leadDays}
            </span>
          </div>
        </div>

        {/* Right: Bespoke Controls */}
        <div className="lg:col-span-5 bg-[#171513] border border-[#2E2924] rounded-2xl p-6 shadow-xl space-y-6">
          {/* 1. Size / Configuration */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2.5">
              1. Select Size &amp; Configuration
            </label>
            <div className="grid grid-cols-1 gap-2">
              {spec.configs.map((cfg, idx) => {
                const isSelected = idx === configIdx;
                return (
                  <button
                    key={cfg.id}
                    type="button"
                    onClick={() => setConfigIdx(idx)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? "border-[#D4AF63] bg-[#1F1C19] ring-1 ring-[#D4AF63]/50"
                        : "border-[#2E2924] bg-[#141210] hover:border-[#5C4E3C]"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#F5EFE6]">{cfg.label}</div>
                      <div className="text-xs text-[#B5AA99]">{cfg.dimensions}</div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-[#D4AF63]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Material & Finish */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2.5">
              2. Material / Finish — <span className="text-[#F5EFE6]">{activeMaterial.name}</span>
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {spec.materials.map((mat, idx) => {
                const isSelected = idx === materialIdx;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialIdx(idx)}
                    className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? "border-[#D4AF63] bg-[#1F1C19] ring-1 ring-[#D4AF63]/50"
                        : "border-[#2E2924] bg-[#141210] hover:border-[#5C4E3C]"
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-full shrink-0 border border-white/20 shadow-inner"
                      style={{ backgroundColor: mat.hex }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#F5EFE6] truncate">{mat.name}</div>
                      <div className="text-[11px] text-[#B5AA99] truncate">{mat.subtitle}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Subtle Personalization */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2.5">
              3. Bespoke Personalization
            </label>
            <div className="space-y-2">
              {spec.personalizations.map((pers, idx) => {
                const isSelected = idx === personalIdx;
                return (
                  <button
                    key={pers.id}
                    type="button"
                    onClick={() => setPersonalIdx(idx)}
                    className={`w-full flex items-start justify-between px-3.5 py-2.5 rounded-xl border text-left transition cursor-pointer ${
                      isSelected
                        ? "border-[#D4AF63] bg-[#1F1C19]"
                        : "border-[#2E2924] bg-[#141210] hover:border-[#5C4E3C]"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-medium text-[#F5EFE6]">{pers.label}</div>
                      <div className="text-xs text-[#B5AA99]">{pers.note}</div>
                    </div>
                    <span className="text-xs font-semibold text-[#D4AF63] shrink-0 ml-2">
                      {pers.priceDelta > 0 ? `+₹${pers.priceDelta.toLocaleString("en-IN")}` : "Included"}
                    </span>
                  </button>
                );
              })}
            </div>

            {needsMonogramInput && (
              <div className="mt-3">
                <label className="block text-xs font-medium text-[#B5AA99] mb-1">
                  Live Monogram / Nameplate Text (max 10 chars):
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={monogramText}
                  onChange={(e) => setMonogramText(e.target.value)}
                  placeholder="e.g. SHARMA or RC"
                  className="w-full px-3.5 py-2 rounded-lg border border-[#3B342C] bg-[#0E0D0C] text-[#F5EFE6] text-sm font-medium tracking-widest uppercase focus:outline-none focus:border-[#D4AF63]"
                />
              </div>
            )}
          </div>

          {/* Price Estimate + WhatsApp CTA */}
          <div className="pt-4 border-t border-[#2E2924] space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-[#B5AA99]">Estimated Workshop-Direct Price</div>
                <div className="text-2xl font-serif font-bold text-[#F5EFE6]">
                  ₹{estMin.toLocaleString("en-IN")} – ₹{estMax.toLocaleString("en-IN")}
                </div>
              </div>
              <span className="text-[11px] bg-[#D4AF63]/15 text-[#D4AF63] border border-[#D4AF63]/30 px-2.5 py-1 rounded-full font-medium">
                Delivery at Actuals
              </span>
            </div>

            <a
              href={buildWhatsAppLink(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] font-semibold py-3.5 px-5 rounded-xl shadow-md transition"
            >
              <MessageCircle className="w-5 h-5" />
              Get Exact Quote &amp; Swatches on WhatsApp
            </a>
            <p className="text-[11px] text-center text-[#B5AA99]">
              No payment needed now • Free 10-min design &amp; dimension check with our Telangana workshop team.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
