import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, MessageCircle, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { ProductCategory, buildWhatsAppLink } from "@/data/racraftData";
import { VISUAL_CARDS } from "@/data/catalogItems";

interface SeoCategoryLandingProps {
  category: ProductCategory;
  slug: string;
  badge: string;
  h1: string;
  subtitle: string;
  highlights: string[];
}

export default function SeoCategoryLanding({
  category,
  slug,
  badge,
  h1,
  subtitle,
  highlights,
}: SeoCategoryLandingProps) {
  const items = VISUAL_CARDS.filter((c) => c.category === category);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://racraft.in";

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h1,
    description: subtitle,
    url: `${siteUrl}/${slug}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.slice(0, 8).map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.title,
        url: `${siteUrl}/${slug}#${item.id}`,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1816] flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <header className="bg-[#0E0D0C] text-[#F5EFE6] border-b border-[#2E2924] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#D4AF63] text-[#0E0D0C] font-serif font-bold text-sm flex items-center justify-center">
              RA
            </span>
            <span className="font-serif text-xl font-bold tracking-tight">RA Craft</span>
          </Link>
          <div className="flex items-center gap-4 text-xs">
            <Link href="/#visualizer" className="text-[#D4AF63] font-semibold hover:underline hidden sm:inline">
              AI Room Visualizer
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-semibold text-[#F5EFE6] hover:text-[#D4AF63] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              All Collections
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#0E0D0C] text-[#F5EFE6] py-14 sm:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#2E2924]">
          <div className="max-w-7xl mx-auto space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171513] border border-[#D4AF63]/40 text-xs font-semibold text-[#D4AF63]">
              <MapPin className="w-3.5 h-3.5" />
              {badge}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight max-w-4xl">
              {h1}
            </h1>
            <p className="text-sm sm:text-base text-[#B5AA99] max-w-3xl leading-relaxed">
              {subtitle}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/#visualizer"
                className="inline-flex items-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] font-semibold px-6 py-3 rounded-xl text-sm transition"
              >
                <Sparkles className="w-4 h-4" />
                Upload Room &amp; Customize Live
              </Link>
              <a
                href={buildWhatsAppLink(
                  `Hi RA Craft! I am looking at your ${h1} page and want a custom quote for my Telangana home.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#171513] hover:bg-[#1F1C19] border border-[#2E2924] text-[#F5EFE6] font-semibold px-5 py-3 rounded-xl text-sm transition"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" />
                WhatsApp Workshop Quote
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
              {highlights.map((hl) => (
                <div
                  key={hl}
                  className="flex items-center gap-2 p-3 rounded-xl bg-[#171513] border border-[#2E2924] text-xs text-[#F5EFE6]"
                >
                  <ShieldCheck className="w-4 h-4 text-[#D4AF63] shrink-0" />
                  <span>{hl}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1816] mb-8">
            Made-to-Order Designs ({items.length} Curated Builds)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const msg = `Hi RA Craft! I saw "${item.title}" (${item.priceRange}, ${item.dimensions}) on your ${h1} page. Please share custom options and pricing.`;
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-sm flex flex-col"
                >
                  <div className="relative h-60 bg-[#F2ECE1]">
                    <img
                      src={item.image}
                      alt={`${item.title} — RA Craft Hyderabad`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 text-[#1A1816] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6B2F]">
                        {item.subCategory} • {item.leadTime}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#1A1816] mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#5C5349] mt-1">{item.materialNote}</p>
                      <div className="mt-3 flex items-baseline justify-between text-xs">
                        <span className="font-bold text-base text-[#1A1816]">{item.priceRange}</span>
                        <span className="text-[#6B6156]">{item.dimensions}</span>
                      </div>
                    </div>

                    <a
                      href={buildWhatsAppLink(msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-[#1A1816] hover:bg-[#2F2A26] text-xs font-semibold text-[#FAF8F5] transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      Enquire on WhatsApp
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-[#0B0A09] text-[#B5AA99] py-8 px-4 border-t border-[#2E2924] text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span>
            © 2026 RA Craft / RA Contractor • Gajularamaram, Hyderabad • +91 83748 97487
          </span>
          <div className="flex flex-wrap gap-4">
            <Link href="/custom-sofas-hyderabad" className="hover:text-[#D4AF63]">
              Custom Sofas Hyderabad
            </Link>
            <Link href="/designer-jhumars-hyderabad" className="hover:text-[#D4AF63]">
              Designer Jhumars Hyderabad
            </Link>
            <Link href="/custom-dining-tables-hyderabad" className="hover:text-[#D4AF63]">
              Dining Tables Hyderabad
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#D4AF63]">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
