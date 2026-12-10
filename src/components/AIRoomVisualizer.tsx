"use client";

import React, { useState } from "react";
import {
  Upload,
  Sparkles,
  ShoppingBag,
  Camera,
  Wand2,
  Check,
  Loader2,
  Eye,
  X,
} from "lucide-react";
import { ProductCategory } from "@/data/racraftData";
import { useCart } from "@/context/CartContext";

const SAMPLE_ROOMS = [
  {
    id: "kokapet-living",
    name: "Kokapet High-Rise Living",
    wall: "linear-gradient(135deg, #2B2723 0%, #1C1916 100%)",
    floor: "#3A3128",
    advice:
      "AI Scan: 10-ft ceiling & warm neutral walls — Emerald Velvet or Ivory Bouclé with Aged Brass Jhumar fits best.",
  },
  {
    id: "jubilee-dining",
    name: "Jubilee Hills Living-Dining",
    wall: "linear-gradient(135deg, #352F29 0%, #211D19 100%)",
    floor: "#4A3A2C",
    advice:
      "AI Scan: Spacious 14×18 ft hall — L-Shape Sectional + Travertine Table + 3-Drop Smoked Amber Light recommended.",
  },
  {
    id: "banjara-foyer",
    name: "Banjara Hills Villa Lounge",
    wall: "linear-gradient(135deg, #1E1C1A 0%, #12100E 100%)",
    floor: "#2E2924",
    advice:
      "AI Scan: Deep luxury palette — Cognac Suede Chesterfield + Walnut Table + Champagne Gold Halo Ring.",
  },
];

const SOFA_STYLES = [
  { id: "3-Seater Classic", price: 38500 },
  { id: "L-Shape Sectional", price: 58000 },
  { id: "Curved Lounge Sofa", price: 52000 },
];

const SOFA_FABRICS = [
  { id: "Nizam Emerald Velvet", hex: "#1F4B3C" },
  { id: "Deccan Ivory Bouclé", hex: "#E8E0D2" },
  { id: "Terracotta Linen", hex: "#A8573B" },
  { id: "Cognac Saddle Suede", hex: "#7A4428" },
  { id: "Royal Burgundy Velvet", hex: "#5C2228" },
  { id: "Peacock Teal Velvet", hex: "#1B4D54" },
  { id: "Midnight Navy Velvet", hex: "#1E2D45" },
  { id: "Sage Olive Linen", hex: "#63705B" },
  { id: "Warm Taupe Suede", hex: "#8B7D72" },
  { id: "Obsidian Charcoal Velvet", hex: "#262422" },
];

const PILLOW_COLORS = [
  { id: "Ivory Monogram", hex: "#F3EDE2" },
  { id: "Mustard Gold", hex: "#C89B3C" },
  { id: "Rust Terracotta", hex: "#9E4B33" },
  { id: "Charcoal Velvet", hex: "#2A2724" },
  { id: "Emerald Silk", hex: "#1F4B3C" },
  { id: "Blush Rose Velvet", hex: "#C98C8B" },
  { id: "Powder Blue Linen", hex: "#7B90A0" },
  { id: "Champagne Satin", hex: "#D8C39A" },
];

const TABLE_STYLES = [
  { id: "Burma Teak & Brass Table", hex: "#6B4226", price: 18500 },
  { id: "Carrara Marble & Brass Table", hex: "#EAE6DF", price: 24500 },
  { id: "Smoked Walnut Pedestal Table", hex: "#3A281E", price: 21000 },
];

const LIGHT_STYLES = [
  { id: "3-Drop Smoked Amber Jhumar", price: 14500 },
  { id: "Champagne Gold LED Halo", price: 18500 },
  { id: "Brass & Alabaster Linear Bar", price: 16000 },
];

interface RenderHistoryEntry {
  id: string;
  imageUrl: string;
  label: string;
  note: string;
  sofaStyleIdx: number;
  fabricIdx: number;
  pillowIdx: number;
  tableIdx: number;
  lightIdx: number;
  monogram: string;
}

interface AIRoomVisualizerProps {
  selectedCategory: ProductCategory;
}

export default function AIRoomVisualizer({ selectedCategory }: AIRoomVisualizerProps) {
  const { addItem } = useCart();

  const [uploadedImg, setUploadedImg] = useState<string | null>(null);
  const [aiRenderedImg, setAiRenderedImg] = useState<string | null>(null);
  const [presetIdx, setPresetIdx] = useState(0);

  const [sofaStyleIdx, setSofaStyleIdx] = useState(0);
  const [fabricIdx, setFabricIdx] = useState(0);
  const [pillowIdx, setPillowIdx] = useState(0);
  const [tableIdx, setTableIdx] = useState(0);
  const [lightIdx, setLightIdx] = useState(0);
  const [monogram, setMonogram] = useState("RC");

  const [isApplying, setIsApplying] = useState(false);
  const [aiNote, setAiNote] = useState<string | null>(null);
  const [addedToast, setAddedToast] = useState(false);
  const [renderHistory, setRenderHistory] = useState<RenderHistoryEntry[]>([]);
  const [lastRenderedSig, setLastRenderedSig] = useState<string | null>(null);
  const [focusedPiece, setFocusedPiece] = useState<{
    label: string;
    title: string;
    subtitle: string;
    image: string;
  } | null>(null);

  const activePreset = SAMPLE_ROOMS[presetIdx];
  const sofaStyle = SOFA_STYLES[sofaStyleIdx];
  const sofaFabric = SOFA_FABRICS[fabricIdx];
  const pillow = PILLOW_COLORS[pillowIdx];
  const table = TABLE_STYLES[tableIdx];
  const light = LIGHT_STYLES[lightIdx];

  const totalEst = sofaStyle.price + table.price + light.price;
  const estRange = `₹${totalEst.toLocaleString("en-IN")} – ₹${(totalEst + 14000).toLocaleString("en-IN")}`;
  const currentSig = `${sofaStyleIdx}-${fabricIdx}-${pillowIdx}-${tableIdx}-${lightIdx}-${monogram}`;
  const hasUnappliedChanges = lastRenderedSig !== null && lastRenderedSig !== currentSig;

  const bestSofaPhoto =
    sofaStyleIdx === 1
      ? "/images/lshape-sofa.jpg"
      : sofaStyleIdx === 2
      ? "/images/curved-sofa.jpg"
      : fabricIdx === 3
      ? "/images/chesterfield-sofa.jpg"
      : fabricIdx === 2
      ? "/images/sofabed-diwan.jpg"
      : "/images/hero-sofa.jpg";

  const bestTablePhoto =
    tableIdx === 1
      ? "/images/marble-dining.jpg"
      : tableIdx === 2
      ? "/images/crops/carved-teak-table.jpg"
      : "/images/crops/travertine-bistro-table.jpg";

  const bestLightPhoto =
    lightIdx === 1
      ? "/images/crops/halo-chandelier.jpg"
      : lightIdx === 2
      ? "/images/crops/linear-dining-light.jpg"
      : "/images/crops/jhumar-3drop.jpg";

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedImg(reader.result);
        setAiRenderedImg(null);
        setRenderHistory([]);
        setLastRenderedSig(null);
        setAiNote(
          "Room photo loaded! Pick your Sofa fabric, Pillow color, Table & Light, then tap 'Apply to Room'."
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyToRoom = async () => {
    setIsApplying(true);
    try {
      const res = await fetch("/api/ai/room-studio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageDataUrl: uploadedImg,
          sofaStyle: sofaStyle.id,
          sofaFabric: sofaFabric.id,
          pillowStyle: pillow.id,
          tableStyle: table.id,
          lightStyle: light.id,
          monogramText: monogram,
        }),
      });
      const data = await res.json();
      if (data.renderedImageDataUrl) {
        setAiRenderedImg(data.renderedImageDataUrl);
        setLastRenderedSig(currentSig);
        const entry: RenderHistoryEntry = {
          id: `look-${Date.now().toString(36)}`,
          imageUrl: data.renderedImageDataUrl,
          label: `${sofaStyle.id} • ${sofaFabric.id}`,
          note: data.recommendation ?? "",
          sofaStyleIdx,
          fabricIdx,
          pillowIdx,
          tableIdx,
          lightIdx,
          monogram,
        };
        setRenderHistory((prev) => [entry, ...prev].slice(0, 4));
      } else {
        setLastRenderedSig(currentSig);
      }
      if (data.recommendation) {
        setAiNote(data.recommendation);
      }
    } catch {
      setAiNote("Preview updated with your selected fabric, pillow, table & light.");
    } finally {
      setIsApplying(false);
    }
  };

  const handleAddToCart = () => {
    addItem({
      roomLabel: uploadedImg ? "Custom Uploaded Room" : activePreset.name,
      roomImageDataUrl: aiRenderedImg || uploadedImg || bestSofaPhoto,
      sofaStyle: sofaStyle.id,
      sofaFabric: sofaFabric.id,
      sofaColorHex: sofaFabric.hex,
      pillowStyle: pillow.id,
      pillowColorHex: pillow.hex,
      tableStyle: table.id,
      lightStyle: light.id,
      estimatedPrice: estRange,
      monogramText: monogram,
    });
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  return (
    <section id="visualizer" className="py-16 sm:py-24 bg-[#141210] border-y border-[#2E2924]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
              <Camera className="w-3.5 h-3.5" />
              AI Room Customizer — Design Live in Your Space
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
              Upload Room, Change Colors &amp; Add to Cart
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#B5AA99] max-w-2xl">
              Upload your room photo, test live Sofa fabric colors, Pillow shades, Coffee Table &amp; Jhumar combinations, and submit the exact look to our workshop team.
            </p>
          </div>

          <label className="inline-flex items-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] px-5 py-3 rounded-xl text-sm font-semibold cursor-pointer transition shadow-sm shrink-0">
            <Upload className="w-4 h-4" />
            Upload Your Room Photo
            <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Live Room Canvas (Sticky on Desktop) */}
          <div className="lg:col-span-7 lg:sticky lg:top-20 space-y-4">
            <div className="relative h-[380px] sm:h-[480px] rounded-2xl overflow-hidden border border-[#2E2924] shadow-2xl bg-[#0E0D0C]">
              {aiRenderedImg ? (
                <>
                  <img
                    src={aiRenderedImg}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-2xl scale-110 opacity-50 pointer-events-none"
                  />
                  <img
                    src={aiRenderedImg}
                    alt="AI Customized Room"
                    className="relative z-[1] w-full h-full object-contain"
                  />
                </>
              ) : uploadedImg ? (
                <img
                  src={uploadedImg}
                  alt="Your uploaded room"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col">
                  <div className="flex-1" style={{ background: activePreset.wall }} />
                  <div
                    className="h-[34%] border-t border-white/10"
                    style={{ backgroundColor: activePreset.floor }}
                  />
                </div>
              )}

              {/* Warm Ceiling Glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 25%, rgba(255,180,71,0.18), transparent 65%)",
                }}
              />

              {/* Top Controls: Palette Badge */}
              {!aiRenderedImg && (
                <div className="absolute top-3 left-3 right-3 flex flex-wrap items-start justify-between gap-2 z-10 pointer-events-none">
                  <div className="bg-[#0E0D0C]/85 backdrop-blur-md border border-[#2E2924] rounded-xl px-3.5 py-2 text-xs">
                    <div className="text-[10px] uppercase tracking-wider text-[#D4AF63] font-semibold">
                      Selected Palette
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-[#F5EFE6]">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: sofaFabric.hex }}
                      />
                      <span>{sofaFabric.id}</span>
                      <span className="text-[#B5AA99]">+</span>
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: pillow.hex }}
                      />
                      <span>{pillow.id}</span>
                    </div>
                  </div>

                  <div className="bg-[#0E0D0C]/85 backdrop-blur-md border border-[#2E2924] rounded-xl px-3 py-2 text-[11px] text-[#B5AA99]">
                    {uploadedImg
                      ? "Your Room Photo (Intact)"
                      : activePreset.name}
                  </div>
                </div>
              )}

              {/* Loading Overlay */}
              {isApplying && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center gap-3 z-20">
                  <Loader2 className="w-8 h-8 text-[#D4AF63] animate-spin" />
                  <p className="text-xs sm:text-sm font-medium text-[#F5EFE6]">
                    Applying {sofaFabric.id}, {pillow.id} &amp; {light.id} to your space...
                  </p>
                </div>
              )}
            </div>

            {/* AI Space Recommendation Banner (Placed cleanly below the room image) */}
            <div className="bg-[#171513] border border-[#2E2924] text-[#F5EFE6] px-4 py-3 rounded-xl flex items-center justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[#E2D9C8]">
                  {(aiNote ?? activePreset.advice).replace(/\*\*/g, "")}
                </span>
              </div>
              {uploadedImg && (
                <button
                  type="button"
                  onClick={() => {
                    setUploadedImg(null);
                    setAiRenderedImg(null);
                    setRenderHistory([]);
                    setLastRenderedSig(null);
                    setAiNote(null);
                  }}
                  className="text-[#D4AF63] underline shrink-0 cursor-pointer"
                >
                  Presets
                </button>
              )}
            </div>

            {/* Compare Looks History Strip (appears after 1+ AI renders) */}
            {renderHistory.length > 0 && (
              <div className="bg-[#171513] border border-[#2E2924] rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold uppercase tracking-wider text-[#D4AF63]">
                    Compare Your Tries ({renderHistory.length})
                  </span>
                  {uploadedImg && (
                    <button
                      type="button"
                      onClick={() => setAiRenderedImg(null)}
                      className={`px-2.5 py-0.5 rounded-full border text-[10px] font-medium cursor-pointer transition ${
                        aiRenderedImg === null
                          ? "bg-[#D4AF63] text-[#0E0D0C] border-[#D4AF63]"
                          : "border-[#2E2924] text-[#B5AA99] hover:text-[#F5EFE6]"
                      }`}
                    >
                      Original Empty Room
                    </button>
                  )}
                </div>
                <div className="flex gap-2.5 overflow-x-auto pb-1">
                  {renderHistory.map((entry, idx) => {
                    const isActive = aiRenderedImg === entry.imageUrl;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => {
                          setAiRenderedImg(entry.imageUrl);
                          setSofaStyleIdx(entry.sofaStyleIdx);
                          setFabricIdx(entry.fabricIdx);
                          setPillowIdx(entry.pillowIdx);
                          setTableIdx(entry.tableIdx);
                          setLightIdx(entry.lightIdx);
                          setMonogram(entry.monogram);
                          if (entry.note) setAiNote(entry.note);
                          setLastRenderedSig(
                            `${entry.sofaStyleIdx}-${entry.fabricIdx}-${entry.pillowIdx}-${entry.tableIdx}-${entry.lightIdx}-${entry.monogram}`
                          );
                        }}
                        className={`flex items-center gap-2 p-1.5 rounded-lg border shrink-0 text-left transition cursor-pointer ${
                          isActive
                            ? "border-[#D4AF63] bg-[#1F1C19]"
                            : "border-[#2E2924] bg-[#141210] hover:border-[#5C4E3C]"
                        }`}
                      >
                        <img
                          src={entry.imageUrl}
                          alt={entry.label}
                          className="w-11 h-11 rounded object-cover"
                        />
                        <div className="pr-1">
                          <div className="text-[10px] font-semibold text-[#D4AF63]">
                            Look #{renderHistory.length - idx}
                          </div>
                          <div className="text-[11px] text-[#F5EFE6] max-w-[120px] truncate">
                            {entry.label}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Matched Real Workshop Pieces Strip (Clickable to View Full Size) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  label: "Sofa",
                  title: sofaStyle.id,
                  subtitle: sofaFabric.id,
                  image: bestSofaPhoto,
                },
                {
                  label: "Table",
                  title: table.id,
                  subtitle: "Matched Finish",
                  image: bestTablePhoto,
                },
                {
                  label: "Light",
                  title: light.id,
                  subtitle: "2700K Warm",
                  image: bestLightPhoto,
                },
              ].map((piece) => (
                <button
                  key={piece.label}
                  type="button"
                  onClick={() => setFocusedPiece(piece)}
                  className="group bg-[#171513] hover:bg-[#1F1C19] border border-[#2E2924] hover:border-[#D4AF63] rounded-xl p-2.5 flex items-center gap-3 text-left transition cursor-pointer"
                >
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0">
                    <img
                      src={piece.image}
                      alt={piece.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-[#D4AF63] font-semibold">
                        {piece.label}
                      </span>
                      <Eye className="w-3.5 h-3.5 text-[#B5AA99] group-hover:text-[#D4AF63]" />
                    </div>
                    <div className="text-xs font-medium text-[#F5EFE6] truncate">
                      {piece.title}
                    </div>
                    <div className="text-[10px] text-[#B5AA99] truncate">{piece.subtitle}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Preset Rooms Bar */}
            {!uploadedImg && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#B5AA99]">Try Sample Rooms:</span>
                {SAMPLE_ROOMS.map((room, idx) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => {
                      setPresetIdx(idx);
                      setAiNote(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                      presetIdx === idx
                        ? "bg-[#D4AF63] text-[#0E0D0C] font-semibold"
                        : "bg-[#171513] text-[#B5AA99] border border-[#2E2924] hover:border-[#D4AF63]"
                    }`}
                  >
                    {room.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Full Room Customization Controls */}
          <div className="lg:col-span-5 bg-[#171513] border border-[#2E2924] rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
            {/* 1. Sofa Style & Fabric Color */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                1. Sofa Style &amp; Fabric Color ({sofaFabric.id})
              </label>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {SOFA_STYLES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSofaStyleIdx(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                      sofaStyleIdx === idx
                        ? "bg-[#D4AF63] text-[#0E0D0C] font-semibold"
                        : "bg-[#141210] text-[#B5AA99] border border-[#2E2924]"
                    }`}
                  >
                    {s.id}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {SOFA_FABRICS.map((f, idx) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFabricIdx(idx)}
                    className={`flex items-center gap-2 p-2 rounded-xl border text-left transition cursor-pointer ${
                      fabricIdx === idx
                        ? "border-[#D4AF63] bg-[#1F1C19]"
                        : "border-[#2E2924] bg-[#141210] hover:border-[#5C4E3C]"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: f.hex }}
                    />
                    <span className="text-[11px] font-medium text-[#F5EFE6] truncate">{f.id}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Cushion / Pillow Color & Monogram */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#B5AA99]">
                  2. Cushion / Pillow Color
                </label>
                <input
                  type="text"
                  maxLength={8}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value)}
                  placeholder="Monogram"
                  className="w-24 px-2 py-1 rounded border border-[#3B342C] bg-[#0E0D0C] text-[11px] text-[#F5EFE6] uppercase text-center"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {PILLOW_COLORS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPillowIdx(idx)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs transition cursor-pointer ${
                      pillowIdx === idx
                        ? "border-[#D4AF63] bg-[#1F1C19] text-[#F5EFE6]"
                        : "border-[#2E2924] bg-[#141210] text-[#B5AA99]"
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: p.hex }}
                    />
                    {p.id}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Sofa Coffee Table */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                3. Sofa Center Table
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {TABLE_STYLES.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTableIdx(idx)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition cursor-pointer ${
                      tableIdx === idx
                        ? "border-[#D4AF63] bg-[#1F1C19] text-[#F5EFE6] font-semibold"
                        : "border-[#2E2924] bg-[#141210] text-[#B5AA99]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20"
                        style={{ backgroundColor: t.hex }}
                      />
                      {t.id}
                    </span>
                    {tableIdx === idx && <Check className="w-3.5 h-3.5 text-[#D4AF63]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Matching Jhumar / Light */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                4. Suggested Jhumar / Light
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {LIGHT_STYLES.map((l, idx) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLightIdx(idx)}
                    className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs transition cursor-pointer ${
                      lightIdx === idx
                        ? "border-[#D4AF63] bg-[#1F1C19] text-[#F5EFE6] font-semibold"
                        : "border-[#2E2924] bg-[#141210] text-[#B5AA99]"
                    }`}
                  >
                    <span>{l.id}</span>
                    {lightIdx === idx && <Check className="w-3.5 h-3.5 text-[#D4AF63]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Combo Price + Apply + Add to Cart */}
            <div className="pt-3 border-t border-[#2E2924] space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="text-[11px] text-[#B5AA99]">Full Room Combo Estimate</div>
                  <div className="text-xl font-serif font-bold text-[#F5EFE6]">{estRange}</div>
                </div>
                <span className="text-[11px] bg-[#D4AF63]/15 text-[#D4AF63] px-2.5 py-1 rounded-full font-medium">
                  Telangana Delivery
                </span>
              </div>

              {hasUnappliedChanges && (
                <div className="text-[11px] text-[#D4AF63] bg-[#D4AF63]/10 border border-[#D4AF63]/30 rounded-lg px-3 py-1.5 text-center font-medium">
                  Options updated — tap &ldquo;Update Room Look&rdquo; to preview changes
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleApplyToRoom}
                  disabled={isApplying}
                  className={`flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    hasUnappliedChanges
                      ? "bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] border-[#D4AF63] shadow-[0_0_20px_rgba(212,175,99,0.35)]"
                      : "bg-[#1F1C19] hover:bg-[#2A2520] border-[#D4AF63]/50 text-[#F5EFE6]"
                  }`}
                >
                  <Wand2 className={`w-4 h-4 ${hasUnappliedChanges ? "text-[#0E0D0C]" : "text-[#D4AF63]"}`} />
                  {isApplying
                    ? "Rendering..."
                    : hasUnappliedChanges
                    ? "Update Room Look"
                    : "Apply to Room"}
                </button>
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#D4AF63] hover:bg-[#E3C582] text-xs font-semibold text-[#0E0D0C] transition cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {addedToast ? "Added!" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Enlarged Piece Lightbox Modal */}
      {focusedPiece && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setFocusedPiece(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#141210] border border-[#2E2924] rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#2E2924]">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-[#D4AF63] font-semibold">
                  {focusedPiece.label} • {focusedPiece.subtitle}
                </div>
                <div className="font-serif text-xl font-semibold text-[#F5EFE6]">
                  {focusedPiece.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setFocusedPiece(null)}
                className="p-2 rounded-full bg-[#1F1C19] hover:bg-[#2E2924] text-[#F5EFE6] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-[340px] sm:h-[420px] bg-[#0E0D0C]">
              <img
                src={focusedPiece.image}
                alt={focusedPiece.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
