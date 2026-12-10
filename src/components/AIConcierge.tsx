"use client";

import React, { useState } from "react";
import { Sparkles, MessageCircle, ArrowRight, Gift } from "lucide-react";
import { buildWhatsAppLink } from "@/data/racraftData";

const ROOM_TYPES = ["Living Room", "Dining Space", "Villa Foyer / Duplex", "Cafe / Lounge"];
const CEILING_SIZES = [
  "Compact Flat (10×12 ft, 9–10 ft ceiling)",
  "Spacious Apartment (14×18 ft, 10 ft ceiling)",
  "Villa / Duplex (18×24+ ft, Double-Height)",
];
const BUDGET_TIERS = ["₹25,000 – ₹50,000", "₹50,000 – ₹90,000", "₹90,000 – ₹1.5L+"];

export default function AIConcierge() {
  const [roomType, setRoomType] = useState(ROOM_TYPES[0]);
  const [size, setSize] = useState(CEILING_SIZES[1]);
  const [budget, setBudget] = useState(BUDGET_TIERS[1]);

  const getRecommendation = () => {
    if (roomType === "Dining Space") {
      return {
        combo: "6-Seater Burma Teak & Brass Dining + 3-Drop Smoked Glass Jhumar",
        reason:
          "Linear or 3-drop hanging lights centered 32 inches above the table create warm luxury without blocking sightlines.",
        savings: "Includes FREE Hyderabad Delivery on Combo",
      };
    }
    if (roomType === "Villa Foyer / Duplex") {
      return {
        combo: "5-Tier Grand Brass Jhumar + Sculptural Foyer Artifact",
        reason:
          "Double-height foyers need vertical drop-rod scaling (6–10 ft) paired with a solid brass & stone centerpiece.",
        savings: "Includes Custom Ceiling Drop-Rod + Electrician Coordination",
      };
    }
    if (roomType === "Cafe / Lounge") {
      return {
        combo: "Custom Branded Velvet Booth Sofas + Matte Black Linear Lights",
        reason:
          "Stain-guard performance upholstery with your cafe logo/brass nameplate gives an unmistakable bespoke identity.",
        savings: "Workshop B2B Trade Pricing Applicable",
      };
    }
    return {
      combo: "L-Shape / 3-Seater Bespoke Sofa (Monogram Cushions) + Brass Hanging Light",
      reason:
        "Pairing a custom-dimensioned sofa with warm 2700K accent lighting transforms standard apartments into designer spaces.",
      savings: "Includes FREE Hyderabad Delivery + Home Swatch Visit",
    };
  };

  const rec = getRecommendation();

  const whatsappConciergeMsg = `Hi racraft AI Concierge! Here is my space profile:\n• Space: ${roomType}\n• Size/Ceiling: ${size}\n• Budget: ${budget}\n• Recommended Combo: ${rec.combo}\n\nPlease help me book a Home Swatch Visit / share exact combo pricing!`;

  return (
    <section id="concierge" className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#E6DFD3]">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#1A1816] text-[#FAF7F2] rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3-Step Quick Selector */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC27D]">
                <Sparkles className="w-3.5 h-3.5" />
                AI Interior Concierge
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold">
                Confused What Fits Your Room?
              </h2>
              <p className="mt-2 text-sm text-[#C8BFA8]">
                Select 3 quick details and get an instant bespoke combo tailored to your ceiling height, room dimensions, and mid-premium budget.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C8BFA8] mb-2">
                  1. Which Space Are You Styling?
                </div>
                <div className="flex flex-wrap gap-2">
                  {ROOM_TYPES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRoomType(r)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer ${
                        roomType === r
                          ? "bg-[#DFC27D] text-[#1A1816]"
                          : "bg-white/10 text-[#FAF7F2] hover:bg-white/15"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C8BFA8] mb-2">
                  2. Room Size & Ceiling Height
                </div>
                <div className="flex flex-wrap gap-2">
                  {CEILING_SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                        size === s
                          ? "bg-[#DFC27D] text-[#1A1816]"
                          : "bg-white/10 text-[#FAF7F2] hover:bg-white/15"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C8BFA8] mb-2">
                  3. Target Budget Range
                </div>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_TIERS.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudget(b)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer ${
                        budget === b
                          ? "bg-[#DFC27D] text-[#1A1816]"
                          : "bg-white/10 text-[#FAF7F2] hover:bg-white/15"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Instant AI Recommendation Card */}
          <div className="lg:col-span-5 bg-[#26221F] border border-[#3E3731] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#DFC27D]">
                AI Recommended Match
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] bg-[#DFC27D]/15 text-[#DFC27D] px-2.5 py-1 rounded-full">
                <Gift className="w-3 h-3" />
                Best Value
              </span>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-white leading-snug">
                {rec.combo}
              </h3>
              <p className="mt-2.5 text-sm text-[#C8BFA8] leading-relaxed">{rec.reason}</p>
            </div>

            <div className="bg-[#1A1816] border border-[#3E3731] rounded-xl px-4 py-3 text-xs text-[#DFC27D] font-medium">
              ✦ {rec.savings}
            </div>

            <a
              href={buildWhatsAppLink(whatsappConciergeMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-[#DFC27D] hover:bg-[#E7CE92] text-[#1A1816] font-semibold py-3.5 px-5 rounded-xl transition"
            >
              <MessageCircle className="w-4 h-4" />
              Book Free Swatch Visit / Get Combo Quote
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
