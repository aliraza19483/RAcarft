"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Check,
  Gift,
  MapPin,
  Upload,
  MessageCircle,
  CheckCircle2,
  Clock,
  Send,
} from "lucide-react";
import { buildWhatsAppLink } from "@/data/racraftData";

const CATEGORY_OPTIONS = [
  { id: "Custom Sofa", label: "Custom Sofa", hint: "₹26k+" },
  { id: "Jhumar & Lights", label: "Jhumar & Lights", hint: "₹5.5k+" },
  { id: "Designer Dining", label: "Designer Dining", hint: "₹24k+" },
  { id: "Artifacts", label: "Artifacts & Wall Art", hint: "₹3.5k+" },
];

const ACTION_MODES = [
  "WhatsApp Instant Quote & Photos",
  "Book Free Home Swatch Visit (Hyd)",
  "Schedule Telangana Workshop Visit",
];

const BUDGET_RANGES = ["₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000+"];

export default function EnquiryFormSection() {
  const [selectedCats, setSelectedCats] = useState<string[]>(["Custom Sofa"]);
  const [cityArea, setCityArea] = useState("");
  const [pin, setPin] = useState("");
  const [preferredMode, setPreferredMode] = useState(ACTION_MODES[0]);
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleCategory = (cat: string) => {
    setSelectedCats((prev) =>
      prev.includes(cat) ? (prev.length > 1 ? prev.filter((c) => c !== cat) : prev) : [...prev, cat]
    );
  };

  const isCombo = selectedCats.length >= 2;

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoName(file.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanPhone = phone.replace(/\D/g, "");
    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit WhatsApp number.");
      return;
    }
    if (!consentAccepted) {
      setErrorMsg("Please accept the Privacy Policy & Terms consent before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          categories: selectedCats,
          city: cityArea.trim() || "Telangana",
          pin,
          preferredMode,
          budget,
          notes,
          photoName,
        }),
      });
      const data = (await res.json()) as { ok: boolean; referenceId?: string; error?: string };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
      } else {
        setSubmittedRef(data.referenceId ?? "RC-NEW");
      }
    } catch {
      setErrorMsg("Network error. Please try again or tap WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappSummary = `Hi racraft! My Enquiry Ref: ${submittedRef ?? "Draft"}\n• Name: ${name || "Customer"}\n• Phone: ${phone}\n• Looking for: ${selectedCats.join(", ")}${
    isCombo ? " (Combo Free Hyd Delivery)" : ""
  }\n• Telangana Area: ${cityArea.trim() || "Telangana"}${pin ? ` (PIN: ${pin})` : ""}\n• Preferred Mode: ${preferredMode}\n• Budget: ${budget}${
    photoName ? `\n• Attached Room/Ref Photo: ${photoName}` : ""
  }${notes ? `\n• Notes: ${notes}` : ""}\n\nPlease share swatches & exact quote!`;

  return (
    <section id="enquire" className="py-16 sm:py-24 bg-[#0E0D0C] text-[#F5EFE6] border-t border-[#2E2924]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
            <Sparkles className="w-3.5 h-3.5" />
            30-Second Bespoke Quote &amp; Swatch Request
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#F5EFE6]">
            Get Your Custom Workshop Quote
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#B5AA99]">
            Pick what you need, choose your Telangana location, and request instant WhatsApp swatches or a free home visit—zero spam, callback within 2 hours.
          </p>
        </div>

        <div className="bg-[#171513] border border-[#2E2924] rounded-3xl p-6 sm:p-10 shadow-2xl">
          {submittedRef ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-14 h-14 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#25D366]" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-[#D4AF63]">
                  Reference ID: {submittedRef}
                </div>
                <h3 className="mt-1 font-serif text-3xl font-semibold text-[#F5EFE6]">
                  Enquiry Received, {name}!
                </h3>
                <p className="mt-2 text-sm text-[#B5AA99] max-w-lg mx-auto">
                  Our Telangana workshop team has received your request for{" "}
                  <strong className="text-[#F5EFE6]">{selectedCats.join(" + ")}</strong> and will reach out within{" "}
                  <strong className="text-[#D4AF63]">2 hours</strong>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={buildWhatsAppLink(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-[#0E0D0C] font-semibold px-6 py-3.5 rounded-xl transition shadow-lg text-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  Send Summary on WhatsApp Now
                </a>
                <button
                  type="button"
                  onClick={() => setSubmittedRef(null)}
                  className="px-5 py-3.5 rounded-xl bg-[#1F1C19] hover:bg-[#2A2520] border border-[#2E2924] text-xs font-semibold text-[#F5EFE6] cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-7">
              {/* Step 1: Multi-select Categories */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#B5AA99]">
                    1. What Are You Looking For? (Select 1 or more)
                  </label>
                  {isCombo && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#D4AF63]/15 text-[#D4AF63] border border-[#D4AF63]/40 px-3 py-1 rounded-full">
                      <Gift className="w-3.5 h-3.5" />
                      Combo Unlocked: FREE Hyderabad Delivery!
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {CATEGORY_OPTIONS.map((opt) => {
                    const active = selectedCats.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleCategory(opt.id)}
                        className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex items-start justify-between gap-2 ${
                          active
                            ? "border-[#D4AF63] bg-[#1F1C19] ring-1 ring-[#D4AF63]/50"
                            : "border-[#2E2924] bg-[#141210] hover:border-[#5C4E3C]"
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#F5EFE6]">{opt.label}</div>
                          <div className="text-[11px] text-[#D4AF63] mt-0.5">{opt.hint}</div>
                        </div>
                        {active && <Check className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Telangana Location & PIN */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8">
                  <label htmlFor="enq-city" className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    2. Telangana City / Area *
                  </label>
                  <input
                    id="enq-city"
                    type="text"
                    required
                    value={cityArea}
                    onChange={(e) => setCityArea(e.target.value)}
                    placeholder="e.g. Kokapet, Hyderabad or Hanamkonda, Warangal"
                    className="w-full px-4 py-3 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  />
                  <p className="mt-1.5 text-[11px] text-[#D4AF63] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    Delivery billed transparently at actuals (FREE in Hyderabad on 2+ item combos).
                  </p>
                </div>

                <div className="md:col-span-4">
                  <label htmlFor="enq-pin" className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    PIN Code (Optional)
                  </label>
                  <input
                    id="enq-pin"
                    type="text"
                    maxLength={6}
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                    placeholder="e.g. 500081"
                    className="w-full px-4 py-3 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  />
                </div>
              </div>

              {/* Step 3: Preferred Action & Optional Photo */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    3. How Should We Help You Next?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {ACTION_MODES.map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPreferredMode(mode)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                          preferredMode === mode
                            ? "bg-[#D4AF63] text-[#0E0D0C] border-[#D4AF63] font-semibold"
                            : "bg-[#141210] text-[#B5AA99] border-[#2E2924] hover:border-[#D4AF63]"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-4">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    Room / Reference Photo (Optional)
                  </label>
                  <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#3B342C] hover:border-[#D4AF63] bg-[#0E0D0C] text-xs text-[#B5AA99] hover:text-[#F5EFE6] cursor-pointer transition">
                    <Upload className="w-4 h-4 text-[#D4AF63] shrink-0" />
                    <span className="truncate">{photoName || "Attach Photo / Plan"}</span>
                    <input type="file" accept="image/*" onChange={handlePhotoSelect} className="hidden" />
                  </label>
                </div>
              </div>

              {/* Step 4: Name, WhatsApp, Budget & Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="enq-name" className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    4. Your Name *
                  </label>
                  <input
                    id="enq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Reddy"
                    className="w-full px-4 py-3 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  />
                </div>

                <div>
                  <label htmlFor="enq-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    WhatsApp Number *
                  </label>
                  <input
                    id="enq-phone"
                    type="tel"
                    required
                    maxLength={12}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-3 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  />
                </div>

                <div>
                  <label htmlFor="enq-budget" className="block text-xs font-semibold uppercase tracking-wider text-[#B5AA99] mb-2">
                    Target Budget
                  </label>
                  <select
                    id="enq-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enq-notes" className="sr-only">
                  Customization Notes
                </label>
                <input
                  id="enq-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional: Mention dimensions, fabric color, monogram text (e.g. SHARMA), or ceiling height..."
                  className="w-full px-4 py-3 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-sm text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                />
              </div>

              {/* DPDP Act 2023 Explicit Form Consent */}
              <label htmlFor="enq-consent" className="flex items-start gap-2.5 text-xs text-[#B5AA99] cursor-pointer">
                <input
                  id="enq-consent"
                  type="checkbox"
                  required
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#3B342C] bg-[#0E0D0C] accent-[#D4AF63] cursor-pointer"
                />
                <span>
                  I consent to RA Craft / RA Contractor collecting my name, phone, and Telangana area solely to respond to this custom quote enquiry under our{" "}
                  <Link href="/privacy-policy" className="text-[#D4AF63] underline hover:text-[#F5EFE6]">
                    Privacy Policy
                  </Link>{" "}
                  &amp;{" "}
                  <Link href="/terms" className="text-[#D4AF63] underline hover:text-[#F5EFE6]">
                    Terms
                  </Link>
                  .
                </span>
              </label>

              {errorMsg && (
                <div className="text-xs text-red-400 bg-red-950/40 border border-red-800/50 rounded-xl px-4 py-2.5">
                  {errorMsg}
                </div>
              )}

              {/* Submit + Direct WhatsApp */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#2E2924]">
                <div className="flex items-center gap-2 text-xs text-[#B5AA99]">
                  <Clock className="w-4 h-4 text-[#D4AF63]" />
                  <span>Workshop team responds within 2 hours • Zero spam calls.</span>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] disabled:opacity-60 text-[#0E0D0C] font-semibold px-8 py-3.5 rounded-xl shadow-lg transition cursor-pointer text-sm"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Submitting..." : "Request Custom Quote"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
