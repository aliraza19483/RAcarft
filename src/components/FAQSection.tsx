"use client";

import React, { useState } from "react";
import { HelpCircle, ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How much does a custom made-to-order sofa cost in Hyderabad?",
    a: "Our workshop-direct 3-Seater bespoke sofas start around ₹36,000–₹46,000, L-Shape sectionals range from ₹56,000–₹76,000, and Curved Bouclé lounges start around ₹52,000. Final pricing depends on exact wall dimensions, fabric grade (Linen, Stain-Guard Velvet, Bouclé, or Saddle Suede), and optional cushion monogramming.",
  },
  {
    q: "What wood and foam do you use inside RA Craft sofas?",
    a: "Every sofa is built on a kiln-dried Burma / Nilambur Teak structural frame paired with 40-Density High-Resilience (HR) foam and heavy-duty webbing/springs, backed by a 5-year structural frame warranty for residential use.",
  },
  {
    q: "Can I upload my room photo to preview colors and fabrics before ordering?",
    a: "Yes. Use our AI Room Visualizer at the top of the website to upload your vacant or living room photo, test 10 sofa fabrics, 8 cushion colors, custom pillow name monograms, center tables, and jhumars, and submit the exact look to our workshop.",
  },
  {
    q: "Can I visit your Hyderabad workshop or book a Home Fabric Swatch Visit?",
    a: "Yes. Our manufacturing workshop is in Mahadevpur Colony, Gajularamaram, Hyderabad (Mon–Sat, 10 AM – 7 PM). You can also book a free Home Fabric Swatch Visit across Hyderabad (Jubilee Hills, Banjara Hills, Gachibowli, Kokapet, Kondapur, Secunderabad) to touch and compare cloth samples in person.",
  },
  {
    q: "Do you deliver outside Hyderabad to Warangal, Karimnagar, or Nizamabad?",
    a: "Yes, we deliver across Hyderabad and all major Telangana districts including Warangal, Karimnagar, Nizamabad, and Khammam. Standard delivery/transport charges are billed transparently at actuals based on distance and floor access.",
  },
  {
    q: "How long does custom manufacturing take and do I get making updates?",
    a: "Most custom sofas take 14–22 days and designer jhumars take 10–18 days. You receive live WhatsApp photo & video updates from our karigars at every stage—from raw wood framing and 40D foam fitting to final upholstery stitching.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 bg-[#FAF8F5] text-[#1A1816] border-t border-[#E6DFD3]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
            <HelpCircle className="w-3.5 h-3.5" />
            Telangana Buyer Guide
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1A1816]">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-[#5C5349]">
            Everything you need to know about custom sizing, materials, AI previews, and Telangana delivery.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#FAF8F5]/60 transition"
                >
                  <span className="font-serif text-base sm:text-lg font-semibold text-[#1A1816]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#9A6B2F] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-[#5C5349] leading-relaxed border-t border-[#F0EAE0] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
