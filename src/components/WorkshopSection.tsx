"use client";

import React from "react";
import { MapPin, Hammer, MessageCircle, Camera, Building2, Navigation } from "lucide-react";
import { WORKSHOP_STAGES, buildWhatsAppLink } from "@/data/racraftData";

const WORKSHOP_MAPS_URL =
  "https://www.google.com/maps/place/INfak+sofa+%26+furniture/@17.5277499,78.4171071,109m/data=!3m1!1e3!4m12!1m5!3m4!2zMTfCsDMxJzM5LjUiTiA3OMKwMjUnMDIuOCJF!8m2!3d17.527626!4d78.41745!3m5!1s0x3bcb8fbdba9464cb:0x4e7c925e237d8785!8m2!3d17.5277311!4d78.4174433!16s%2Fg%2F11md25qrhz?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D";

export default function WorkshopSection() {
  const visitMsg =
    "Hi racraft! I would like to visit your Hyderabad workshop (or book a Home Fabric Swatch Visit) to inspect frame wood and cloth materials before ordering.";

  const architectMsg =
    "Hi racraft! I am an Interior Designer / Architect in Telangana looking for custom made-to-order sofas, jhumars, or dining tables for a client project.";

  return (
    <section id="workshop" className="py-16 sm:py-24 bg-[#FAF8F5] text-[#1A1816] border-t border-[#E6DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Workshop Location & Transparency */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
                <Hammer className="w-3.5 h-3.5" />
                Inside Our Workshop
              </span>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1A1816]">
                Watch Your Piece Come Alive — Live from Our Telangana Workshop
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#5C5349] leading-relaxed">
                No blind online ordering. Every custom sofa, dining table, and jhumar is handcrafted by our master karigars from raw cloth, seasoned wood, and solid brass. You get real WhatsApp photo &amp; video updates at every stage.
              </p>
            </div>

            {/* Workshop Location Card */}
            <div className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-sm">
              <div className="h-44 overflow-hidden relative">
                <img
                  src="/images/workshop-craft.jpg"
                  alt="racraft Hyderabad Workshop"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5EFE6] border border-[#E6DFD3] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#9A6B2F]" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                      Manufacturing Workshop (Telangana)
                    </div>
                    <div className="text-base font-semibold text-[#1A1816] mt-0.5">
                      RA Craft Studio &amp; Workshop — Gajularamaram
                    </div>
                    <p className="text-xs text-[#6B6156] mt-1">
                      Mahadevpur Colony, Gajularamaram, Hyderabad, Telangana 500055 • Open for scheduled material &amp; frame inspections (Mon–Sat, 10 AM – 7 PM)
                    </p>
                  </div>
                </div>

                {/* Embedded Google Map Preview */}
                <div className="rounded-xl overflow-hidden border border-[#E6DFD3] h-36 bg-[#FAF8F5]">
                  <iframe
                    title="RA Craft Workshop Location — Gajularamaram, Hyderabad"
                    src="https://maps.google.com/maps?q=17.5277311,78.4174433&z=16&output=embed"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Parent Brand Trust Strip: RA Contractor */}
                <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-xl p-3.5 text-xs text-[#5C5349] space-y-1">
                  <div className="font-semibold text-[#1A1816]">
                    Backed by{" "}
                    <a
                      href="https://racontractor.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9A6B2F] underline hover:text-[#1A1816]"
                    >
                      RA Contractor (racontractor.in)
                    </a>
                  </div>
                  <p>
                    Hyderabad&apos;s trusted False Ceiling &amp; Turnkey Interior Contractors serving Jubilee Hills, Banjara Hills, Gachibowli, Kokapet, Kondapur &amp; Secunderabad — giving you in-house electrician &amp; ceiling-load support for Jhumar installations.
                  </p>
                  <p className="font-medium text-[#1A1816] pt-0.5">
                    Call / WhatsApp: +91 83748 97487 • racontractor35@gmail.com
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={buildWhatsAppLink(visitMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1A1816] hover:bg-[#2F2A26] text-[#FAF8F5] text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    Book Workshop / Home Swatch Visit
                  </a>
                  <a
                    href={WORKSHOP_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-[#EFE8DC] border border-[#D8CFC0] text-[#1A1816] text-xs font-semibold px-4 py-2.5 rounded-xl transition"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#9A6B2F]" />
                    Get Google Maps Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Architect / Trade Portal */}
            <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 flex items-start justify-between gap-4 shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                  <Building2 className="w-3.5 h-3.5" />
                  For Architects &amp; Interior Designers
                </div>
                <p className="text-xs text-[#5C5349]">
                  Need custom dimensions, trade pricing, or cafe/villa bulk orders in Telangana?
                </p>
              </div>
              <a
                href={buildWhatsAppLink(architectMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-3.5 py-2 rounded-xl bg-[#FAF8F5] border border-[#D8CFC0] hover:border-[#1A1816] text-xs font-semibold text-[#1A1816] transition"
              >
                Trade Inquiry
              </a>
            </div>
          </div>

          {/* Right: 4-Stage Live Making Updates Timeline */}
          <div className="lg:col-span-7 bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#EFE8DC]">
              <div className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-[#9A6B2F]" />
                <h3 className="font-serif text-2xl font-semibold text-[#1A1816]">
                  4-Stage Live Making Updates on WhatsApp
                </h3>
              </div>
              <span className="text-xs font-semibold text-[#234237] bg-[#234237]/10 px-3 py-1 rounded-full">
                100% Transparent
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WORKSHOP_STAGES.map((item) => (
                <div
                  key={item.stage}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#EFE8DC] hover:border-[#9A6B2F] transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#9A6B2F]">
                      {item.stage}
                    </span>
                    <span className="text-[11px] font-medium text-[#6B6156] bg-white px-2 py-0.5 rounded-full border border-[#E6DFD3]">
                      {item.day}
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm text-[#1A1816]">{item.title}</h4>
                  <p className="text-xs text-[#5C5349] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            {/* Real Workshop & Craft Gallery (Actual Gajularamaram Floor Photos) */}
            <div className="mt-6 pt-6 border-t border-[#EFE8DC]">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                  Real Workshop &amp; On-Site Craft Photos
                </span>
                <span className="text-[11px] text-[#6B6156]">
                  Actual Telangana Karigar Builds
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    src: "/images/real/workshop/workshop-02.jpg",
                    title: "40D HR Foam & Timber Frame",
                    sub: "Live upholstery stage at Gajularamaram",
                  },
                  {
                    src: "/images/real/workshop/workshop-01.jpg",
                    title: "Tufted Headboard + Brass Trim",
                    sub: "Custom fabric wall-panel installation",
                  },
                  {
                    src: "/images/real/workshop/workshop-03.jpg",
                    title: "Bespoke Velvet Headboard",
                    sub: "Custom-cut multi-tone velvet craft",
                  },
                ].map((photo) => (
                  <div
                    key={photo.src}
                    className="group rounded-2xl overflow-hidden border border-[#E6DFD3] bg-[#FAF8F5]"
                  >
                    <div className="h-32 overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-2.5">
                      <div className="text-xs font-semibold text-[#1A1816] truncate">
                        {photo.title}
                      </div>
                      <div className="text-[11px] text-[#6B6156] truncate">
                        {photo.sub}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
