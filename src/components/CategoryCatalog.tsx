"use client";

import React, { useState } from "react";
import { Box, MessageCircle, Sparkles, ArrowUpRight, Layers, Search, Eye } from "lucide-react";
import { ProductCategory, buildWhatsAppLink } from "@/data/racraftData";
import { VISUAL_CARDS, VisualCatalogCard } from "@/data/catalogItems";
import realCatalogMapping from "@/data/real-catalog-mapping.json";
import ProductQuick3DModal from "./ProductQuick3DModal";

interface RealCatalogEntry {
  id: string;
  category: string;
  subCategory: string;
  title: string;
  dimensions: string;
  priceRange: string;
  materialNote: string;
  image: string;
}

const ALL_REAL_SOFAS: VisualCatalogCard[] = (realCatalogMapping as RealCatalogEntry[])
  .filter((item) => item.category === "sofa")
  .map((item, idx) => ({
    id: item.id,
    title: item.title,
    category: "sofa",
    subCategory: item.subCategory,
    image: item.image,
    priceRange: item.priceRange,
    dimensions: item.dimensions,
    leadTime: "14–22 Days",
    badge: `Real Build #${String(idx + 1).padStart(2, "0")}`,
    materialNote: item.materialNote,
  }));

const SOFA_ARCHIVE_FILTERS = [
  { id: "all", label: "All Real Builds" },
  { id: "lshape", label: "L-Shape & Sectional" },
  { id: "curved", label: "Curved Lounge" },
  { id: "seater", label: "3-Seater & Loveseat" },
  { id: "sleeper", label: "Sleeper & Chaise" },
] as const;

const FILTER_TABS: { id: "all" | ProductCategory; label: string }[] = [
  { id: "sofa", label: "Custom Sofas" },
  { id: "jhumar", label: "Jhumar & Lights" },
  { id: "dining", label: "Dining & Tables" },
  { id: "artifact", label: "Artifacts" },
  { id: "all", label: "Featured Mix" },
];

interface CategoryCatalogProps {
  activeCategory: "all" | ProductCategory;
  onChangeCategory: (category: "all" | ProductCategory) => void;
  onSelectFor3D: (category: ProductCategory) => void;
}

export default function CategoryCatalog({
  activeCategory,
  onChangeCategory,
  onSelectFor3D,
}: CategoryCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewItem, setQuickViewItem] = useState<VisualCatalogCard | null>(null);
  const [sofaArchiveFilter, setSofaArchiveFilter] = useState<string>("all");
  const [archiveLimit, setArchiveLimit] = useState<number>(12);

  const filteredRealSofas = ALL_REAL_SOFAS.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subCategory.toLowerCase().includes(q) ||
      item.materialNote.toLowerCase().includes(q);
    if (!matchesSearch) return false;

    const sub = item.subCategory.toLowerCase();
    if (sofaArchiveFilter === "lshape") return sub.includes("l-shape") || sub.includes("sectional") || sub.includes("modular");
    if (sofaArchiveFilter === "curved") return sub.includes("curved") || sub.includes("organic");
    if (sofaArchiveFilter === "sleeper") return sub.includes("bed") || sub.includes("sleeper") || sub.includes("chaise");
    if (sofaArchiveFilter === "seater") return sub.includes("seater") || sub.includes("fabric") || sub.includes("velvet") || sub.includes("ribbed");
    return true;
  });

  const handleCategoryClick = (cat: "all" | ProductCategory) => {
    onChangeCategory(cat);
    setSearchQuery("");
  };

  // Show strictly 100%-unique non-overlapping visual cards!
  const visualCards =
    activeCategory === "all"
      ? [
          VISUAL_CARDS.find((c) => c.id === "v-sofa-1")!,
          VISUAL_CARDS.find((c) => c.id === "v-sofa-2")!,
          VISUAL_CARDS.find((c) => c.id === "v-light-1")!,
          VISUAL_CARDS.find((c) => c.id === "v-light-2")!,
          VISUAL_CARDS.find((c) => c.id === "v-dining-1")!,
          VISUAL_CARDS.find((c) => c.id === "v-dining-2")!,
          VISUAL_CARDS.find((c) => c.id === "v-art-1")!,
          VISUAL_CARDS.find((c) => c.id === "v-art-4")!,
        ]
      : VISUAL_CARDS.filter((c) => c.category === activeCategory);

  const filteredVisualCards = searchQuery.trim()
    ? VISUAL_CARDS.filter(
        (c) =>
          (activeCategory === "all" || c.category === activeCategory) &&
          (c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.materialNote.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : visualCards;

  const handleOpenStudio = (cat: ProductCategory) => {
    onSelectFor3D(cat);
    const el = document.getElementById("studio");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="catalog"
      className="py-16 sm:py-24 bg-[#FAF8F5] text-[#1A1816] border-y border-[#E6DFD3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
              <Layers className="w-3.5 h-3.5" />
              Curated Visual Gallery
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#1A1816]">
              Explore by Category &amp; Craft
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C5349] max-w-2xl">
              Every card below displays its own distinct, authentic product shot—crafted to order in our Telangana workshop.
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#9A6B2F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sofa, jhumar, marble, brass..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#D8CFC0] bg-white text-sm text-[#1A1816] focus:outline-none focus:border-[#1A1816]"
            />
          </div>
        </div>

        {/* Main Category Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleCategoryClick(tab.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                  active
                    ? "bg-[#1A1816] text-[#FAF8F5] font-semibold shadow-sm"
                    : "bg-white text-[#5C5349] border border-[#E0D7C8] hover:border-[#9A6B2F] hover:text-[#1A1816]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Distinct Visual Cards Grid */}
        {filteredVisualCards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVisualCards.map((item) => {
              const msg = `Hi racraft! I saw "${item.title}" (${item.priceRange}, ${item.dimensions}) in your gallery. Can you share fabric/finish options and exact pricing for my Telangana home?`;
              return (
                <div
                  key={item.id}
                  className="group bg-white border border-[#E6DFD3] hover:border-[#9A6B2F] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition flex flex-col"
                >
                  {/* Photo (Click for 3D Quick View) */}
                  <button
                    type="button"
                    onClick={() => setQuickViewItem(item)}
                    className="relative h-60 w-full overflow-hidden bg-[#F2ECE1] cursor-pointer text-left block"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-white/95 text-[#1A1816] text-[11px] font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                        <Sparkles className="w-3 h-3 text-[#9A6B2F]" />
                        {item.badge}
                      </span>
                    </div>

                    <span className="absolute top-3 right-3 bg-black/75 text-white text-[11px] font-medium px-2.5 py-1 rounded-full flex items-center gap-1 opacity-90 group-hover:opacity-100 transition">
                      <Eye className="w-3 h-3 text-[#D4AF63]" />
                      3D View
                    </span>

                    <span className="absolute bottom-3 left-3 text-[11px] font-medium text-white bg-black/70 px-2.5 py-1 rounded-full">
                      {item.subCategory} • {item.leadTime}
                    </span>
                  </button>

                  {/* Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#1A1816] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#6B6156]">{item.materialNote}</p>

                      <div className="mt-3 flex items-center justify-between text-xs border-t border-[#EFE8DC] pt-3">
                        <div>
                          <span className="text-[#6B6156] block text-[11px]">Workshop-Direct</span>
                          <span className="text-base font-bold text-[#1A1816]">
                            {item.priceRange}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[#6B6156] block text-[11px]">Dimensions</span>
                          <span className="font-semibold text-[#1A1816]">{item.dimensions}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => handleOpenStudio(item.category)}
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FAF8F5] hover:bg-[#EFE8DC] border border-[#E0D7C8] text-xs font-semibold text-[#1A1816] transition cursor-pointer"
                      >
                        <Box className="w-3.5 h-3.5 text-[#9A6B2F]" />
                        Customize
                      </button>
                      <a
                        href={buildWhatsAppLink(msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#1A1816] hover:bg-[#2F2A26] text-xs font-semibold text-[#FAF8F5] transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                        Enquire
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Complete Real Hyderabad Sofa Archive (All 78 Photos in One Place) */}
        {(activeCategory === "sofa" || activeCategory === "all") && (
          <div id="all-real-sofas" className="mt-16 pt-12 border-t border-[#E6DFD3]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Complete Workshop Lookbook • {ALL_REAL_SOFAS.length} Real Photos
                </span>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#1A1816]">
                  All {ALL_REAL_SOFAS.length} Real Hyderabad Sofa &amp; Upholstery Builds
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#5C5349]">
                  Click any photo for an interactive 3D Quick-View or request custom dimensions &amp; fabric swatches on WhatsApp.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {SOFA_ARCHIVE_FILTERS.map((f) => {
                  const active = sofaArchiveFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => {
                        setSofaArchiveFilter(f.id);
                        setArchiveLimit(12);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer ${
                        active
                          ? "bg-[#9A6B2F] text-white font-semibold"
                          : "bg-white text-[#5C5349] border border-[#E0D7C8] hover:border-[#9A6B2F]"
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredRealSofas.slice(0, archiveLimit).map((item) => {
                const msg = `Hi racraft! I liked "${item.title}" (${item.badge}, ${item.priceRange}) from your All Real Sofas gallery. Please share fabric options and pricing for my Telangana home.`;
                return (
                  <div
                    key={item.id}
                    className="group bg-white border border-[#E6DFD3] hover:border-[#9A6B2F] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setQuickViewItem(item)}
                      className="relative h-44 sm:h-48 w-full overflow-hidden bg-[#F2ECE1] cursor-pointer text-left block"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/70 text-[10px] font-medium text-[#FAF8F5]">
                        {item.badge}
                      </span>
                      <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-white/90 text-[#1A1816] opacity-0 group-hover:opacity-100 transition shadow">
                        <Eye className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    <div className="p-3 flex-1 flex flex-col justify-between gap-2">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[#9A6B2F] truncate">
                          {item.subCategory}
                        </div>
                        <h4 className="font-serif text-sm font-semibold text-[#1A1816] line-clamp-1 mt-0.5">
                          {item.title}
                        </h4>
                        <div className="text-xs font-semibold text-[#1A1816] mt-1">
                          {item.priceRange}
                        </div>
                      </div>

                      <a
                        href={buildWhatsAppLink(msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-[#1A1816] hover:bg-[#2F2A26] text-[11px] font-semibold text-[#FAF8F5] transition"
                      >
                        <MessageCircle className="w-3 h-3 text-[#25D366]" />
                        Enquire on WhatsApp
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredRealSofas.length > archiveLimit && (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setArchiveLimit((prev) => prev + 16)}
                  className="px-6 py-2.5 rounded-full bg-[#1A1816] hover:bg-[#2F2A26] text-xs sm:text-sm font-semibold text-[#FAF8F5] transition cursor-pointer shadow-sm"
                >
                  Load 16 More ({filteredRealSofas.length - archiveLimit} remaining)
                </button>
                <button
                  type="button"
                  onClick={() => setArchiveLimit(filteredRealSofas.length)}
                  className="px-5 py-2.5 rounded-full bg-white border border-[#D8CFC0] hover:border-[#1A1816] text-xs sm:text-sm font-medium text-[#1A1816] transition cursor-pointer"
                >
                  Show All {filteredRealSofas.length}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Interactive 3D Quick-View Modal */}
      <ProductQuick3DModal
        item={quickViewItem}
        onClose={() => setQuickViewItem(null)}
        onCustomizeInStudio={() => {
          if (quickViewItem) {
            handleOpenStudio(quickViewItem.category);
            setQuickViewItem(null);
          }
        }}
      />
    </section>
  );
}
