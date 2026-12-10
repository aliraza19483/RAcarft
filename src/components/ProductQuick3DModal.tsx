"use client";

import React, { useState } from "react";
import { X, Box, Camera, MessageCircle, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import { VisualCatalogCard } from "@/data/catalogItems";
import { CATEGORIES, buildWhatsAppLink } from "@/data/racraftData";
import Product3DViewer from "./Product3DViewer";

interface ProductQuick3DModalProps {
  item: VisualCatalogCard | null;
  onClose: () => void;
  onCustomizeInStudio: () => void;
}

export default function ProductQuick3DModal({
  item,
  onClose,
  onCustomizeInStudio,
}: ProductQuick3DModalProps) {
  const [mode, setMode] = useState<"depth" | "3d">("depth");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  if (!item) return null;

  const spec = CATEGORIES[item.category];
  const whatsappMsg = `Hi racraft! I inspected "${item.title}" (${item.priceRange}, ${item.dimensions}) in 3D Quick View. Please share exact pricing, swatches & Telangana delivery details.`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 10 });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#141210] border border-[#2E2924] rounded-3xl overflow-hidden shadow-2xl text-[#F5EFE6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#2E2924] bg-[#171513]">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF63]">
              {item.subCategory} • {item.leadTime}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F5EFE6]">
              {item.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-xl bg-[#0E0D0C] border border-[#2E2924] p-1">
              <button
                type="button"
                onClick={() => setMode("depth")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  mode === "depth"
                    ? "bg-[#D4AF63] text-[#0E0D0C]"
                    : "text-[#B5AA99] hover:text-[#F5EFE6]"
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                3D Depth Photo
              </button>
              <button
                type="button"
                onClick={() => setMode("3d")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  mode === "3d"
                    ? "bg-[#D4AF63] text-[#0E0D0C]"
                    : "text-[#B5AA99] hover:text-[#F5EFE6]"
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                360° 3D Model
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-[#1F1C19] hover:bg-[#2E2924] text-[#F5EFE6] transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div className="p-5 sm:p-6 space-y-5">
          {mode === "3d" ? (
            <Product3DViewer
              category={item.category}
              configId={spec.configs[0].id}
              materialHex={spec.materials[0].hex}
              roughness={spec.materials[0].roughness}
              metalness={spec.materials[0].metalness}
              personalizationId={spec.personalizations[0].id}
              monogramText="RC"
              glbUrl={`/models/${item.id}.glb`}
            />
          ) : (
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setTilt({ x: 0, y: 0 })}
              className="relative w-full h-[340px] sm:h-[420px] rounded-2xl overflow-hidden border border-[#2E2924] bg-[#0E0D0C] flex items-center justify-center"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-200 ease-out"
                style={{
                  transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${zoom})`,
                }}
              />
              <div className="absolute top-3 left-3 bg-[#0E0D0C]/80 border border-[#2E2924] px-3 py-1.5 rounded-full text-xs flex items-center gap-1.5 backdrop-blur-md pointer-events-none">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF63]" />
                <span>Move cursor for 3D depth • Switch tab for 360° 3D</span>
              </div>

              <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                  className="p-2 rounded-full bg-[#0E0D0C]/85 border border-[#2E2924] hover:border-[#D4AF63] text-[#F5EFE6] cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                  className="p-2 rounded-full bg-[#0E0D0C]/85 border border-[#2E2924] hover:border-[#D4AF63] text-[#F5EFE6] cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Bottom Info + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <div>
              <div className="text-xs text-[#B5AA99]">{item.materialNote}</div>
              <div className="mt-1 flex items-center gap-4 text-sm">
                <span className="font-bold text-[#D4AF63]">{item.priceRange}</span>
                <span className="text-[#B5AA99]">• {item.dimensions}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onCustomizeInStudio}
                className="px-4 py-2.5 rounded-xl bg-[#1F1C19] hover:bg-[#2A2520] border border-[#2E2924] hover:border-[#D4AF63] text-xs font-semibold text-[#F5EFE6] transition cursor-pointer"
              >
                Open Full Studio
              </button>
              <a
                href={buildWhatsAppLink(whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF63] hover:bg-[#E3C582] text-xs font-semibold text-[#0E0D0C] transition"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
