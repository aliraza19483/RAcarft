"use client";

import React, { useState } from "react";
import { Truck, MapPin, CheckCircle2 } from "lucide-react";
import { TELANGANA_ZONES } from "@/data/racraftData";

export default function TelanganaDeliveryEstimator() {
  const [selectedZoneId, setSelectedZoneId] = useState(TELANGANA_ZONES[0].id);
  const [pinInput, setPinInput] = useState("");

  const handlePinLookup = (val: string) => {
    const cleaned = val.replace(/\D/g, "").slice(0, 6);
    setPinInput(cleaned);
    if (cleaned.startsWith("500")) {
      if (["500003", "500014", "500039", "500094"].includes(cleaned)) {
        setSelectedZoneId("secunderabad-east");
      } else {
        setSelectedZoneId("hyderabad-orr");
      }
    } else if (cleaned.startsWith("506") || cleaned.startsWith("505") || cleaned.startsWith("502")) {
      setSelectedZoneId("warangal-karimnagar");
    } else if (cleaned.startsWith("50")) {
      setSelectedZoneId("rest-telangana");
    }
  };

  const activeZone =
    TELANGANA_ZONES.find((z) => z.id === selectedZoneId) ?? TELANGANA_ZONES[0];

  return (
    <section id="delivery" className="py-16 bg-white text-[#1A1816] border-t border-[#E6DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
                <Truck className="w-4 h-4" />
                Transparent Telangana Delivery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1A1816]">
                No Hidden Markups — Delivery at Actuals
              </h2>
              <p className="text-sm sm:text-base text-[#5C5349]">
                Because every racraft piece is built to order at our Telangana workshop without showroom middlemen, transport is billed transparently at actuals.{" "}
                <span className="font-semibold text-[#1A1816]">
                  Order 2+ items (e.g., Sofa + Jhumar) to unlock FREE Hyderabad delivery.
                </span>
              </p>

              {/* PIN Input */}
              <div className="pt-2">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#6B6156] mb-2">
                  Check Your Telangana PIN Code or Select Zone:
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <MapPin className="w-4 h-4 text-[#9A6B2F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={pinInput}
                      onChange={(e) => handlePinLookup(e.target.value)}
                      placeholder="Enter Telangana PIN (e.g. 500081, 506002)"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#D8CFC0] bg-white text-[#1A1816] text-sm focus:outline-none focus:border-[#1A1816]"
                    />
                  </div>
                  <select
                    value={selectedZoneId}
                    onChange={(e) => setSelectedZoneId(e.target.value)}
                    className="px-4 py-2.5 rounded-xl border border-[#D8CFC0] bg-white text-sm font-medium text-[#1A1816] focus:outline-none focus:border-[#1A1816]"
                  >
                    {TELANGANA_ZONES.map((z) => (
                      <option key={z.id} value={z.id}>
                        {z.name.split("(")[0].trim()}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Zone Estimate Card */}
            <div className="lg:col-span-6 bg-white border border-[#E6DFD3] rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-2 border-b border-[#EFE8DC] pb-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                    Selected Zone ({activeZone.pincodes})
                  </div>
                  <div className="text-base font-semibold text-[#1A1816] mt-0.5">
                    {activeZone.name}
                  </div>
                </div>
                <span className="text-xs font-semibold bg-[#F5EFE6] text-[#5C3D2E] border border-[#E6DFD3] px-2.5 py-1 rounded-full shrink-0">
                  {activeZone.eta}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#FAF8F5] rounded-xl p-3.5 border border-[#EFE8DC]">
                  <div className="text-xs text-[#6B6156]">Sofa / Dining Table</div>
                  <div className="text-sm font-bold text-[#1A1816] mt-1">
                    {activeZone.sofaDiningCost}
                  </div>
                </div>
                <div className="bg-[#FAF8F5] rounded-xl p-3.5 border border-[#EFE8DC]">
                  <div className="text-xs text-[#6B6156]">Jhumar / Artifacts</div>
                  <div className="text-sm font-bold text-[#1A1816] mt-1">
                    {activeZone.jhumarArtifactCost}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-[#5C5349] pt-1">
                <CheckCircle2 className="w-4 h-4 text-[#234237] shrink-0" />
                <span>{activeZone.installationNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
