"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  X,
  ShoppingBag,
  Trash2,
  Send,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppLink } from "@/data/racraftData";

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, removeItem, clearCart } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [pin, setPin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderId: string;
    summary: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const cleanPhone = phone.replace(/\D/g, "");
    if (!name.trim() || cleanPhone.length < 10) {
      setErrorMsg("Please enter your name and valid 10-digit WhatsApp number.");
      return;
    }
    if (!consentAccepted) {
      setErrorMsg("Please accept the Privacy Policy & Terms consent before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/cart-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          city: city.trim() || "Telangana",
          pin,
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error ?? "Could not submit your bespoke cart.");
      } else {
        const itemLines = items
          .map(
            (it, idx) =>
              `${idx + 1}. ${it.roomLabel}: ${it.sofaStyle} (${it.sofaFabric}), ${it.pillowStyle} Pillows, ${it.tableStyle}, ${it.lightStyle} [${it.estimatedPrice}]`
          )
          .join("\n");

        const summary = `Hi racraft! I submitted my Bespoke Room Cart (Ref: ${data.orderId})\n• Name: ${name}\n• Phone: ${cleanPhone}\n• Area: ${city || "Telangana"}${
          pin ? ` (${pin})` : ""
        }\n\nSelected Looks:\n${itemLines}\n\nPlease share final workshop quote & swatches!`;

        setSubmittedOrder({ orderId: data.orderId, summary });
        clearCart();
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="w-full max-w-md bg-[#141210] border-l border-[#2E2924] h-full flex flex-col text-[#F5EFE6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#2E2924] bg-[#171513] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF63]" />
            <div>
              <h3 className="font-serif text-xl font-semibold">Your Bespoke Room Cart</h3>
              <p className="text-[11px] text-[#B5AA99]">
                {items.length} customized look{items.length === 1 ? "" : "s"} ready for owner review
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              setSubmittedOrder(null);
            }}
            className="p-2 rounded-full bg-[#1F1C19] hover:bg-[#2E2924] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {submittedOrder ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#25D366]/15 border border-[#25D366]/40 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 text-[#25D366]" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[#D4AF63]">
                Order Ref: {submittedOrder.orderId}
              </div>
              <h4 className="font-serif text-2xl font-semibold">
                Sent to racraft Workshop Team!
              </h4>
              <p className="text-xs text-[#B5AA99] leading-relaxed">
                Your room photo, fabric colors, pillows, table &amp; light selections have been saved for our team. We will contact you within 2 hours.
              </p>
              <a
                href={buildWhatsAppLink(submittedOrder.summary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#20BD5A] text-[#0E0D0C] font-semibold text-sm transition"
              >
                <MessageCircle className="w-4 h-4" />
                Open Summary in WhatsApp
              </a>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <Sparkles className="w-10 h-10 text-[#D4AF63] mx-auto opacity-80" />
              <h4 className="font-serif text-xl font-semibold">Your Bespoke Cart is Empty</h4>
              <p className="text-xs text-[#B5AA99] max-w-xs mx-auto">
                Upload your room photo in the AI Room Customizer, pick your Sofa fabric, Pillow color, Table &amp; Light, then tap &ldquo;Add to Cart&rdquo;.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#171513] border border-[#2E2924] rounded-2xl p-3.5 flex gap-3.5"
                  >
                    <img
                      src={item.roomImageDataUrl}
                      alt={item.roomLabel}
                      className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#2E2924]"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-semibold text-[#D4AF63] truncate">
                          {item.roomLabel}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="text-[#B5AA99] hover:text-red-400 cursor-pointer"
                          title="Remove"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-[#F5EFE6] truncate">
                        {item.sofaStyle} • {item.sofaFabric}
                      </div>
                      <div className="text-[11px] text-[#B5AA99] space-y-0.5">
                        <div>Pillows: {item.pillowStyle}{item.monogramText ? ` ("${item.monogramText}")` : ""}</div>
                        <div>Table: {item.tableStyle}</div>
                        <div>Light: {item.lightStyle}</div>
                      </div>
                      <div className="text-xs font-bold text-[#D4AF63] pt-0.5">
                        {item.estimatedPrice}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Submit to Owner Form */}
              <form onSubmit={handleSubmitOrder} className="bg-[#171513] border border-[#2E2924] rounded-2xl p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
                  Submit Look &amp; Image to Owner
                </div>
                <input
                  type="text"
                  required
                  aria-label="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-xs text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                />
                <input
                  type="tel"
                  required
                  aria-label="10-Digit WhatsApp Number"
                  maxLength={12}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-Digit WhatsApp Number *"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-xs text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    required
                    aria-label="Telangana City or Area"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Telangana City / Area *"
                    className="col-span-2 px-3.5 py-2.5 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-xs text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  />
                  <input
                    type="text"
                    aria-label="PIN Code"
                    maxLength={6}
                    value={pin}
                    onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                    placeholder="PIN"
                    className="px-3 py-2.5 rounded-xl border border-[#3B342C] bg-[#0E0D0C] text-xs text-[#F5EFE6] focus:outline-none focus:border-[#D4AF63] focus-visible:ring-2 focus-visible:ring-[#D4AF63]/60"
                  />
                </div>

                <label htmlFor="cart-consent" className="flex items-start gap-2 text-[11px] text-[#B5AA99] cursor-pointer">
                  <input
                    id="cart-consent"
                    type="checkbox"
                    required
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-[#3B342C] bg-[#0E0D0C] accent-[#D4AF63] cursor-pointer"
                  />
                  <span>
                    I consent to share these details &amp; room preview for my custom quote under our{" "}
                    <Link href="/privacy-policy" className="text-[#D4AF63] underline">
                      Privacy Policy
                    </Link>{" "}
                    &amp;{" "}
                    <Link href="/refund-policy" className="text-[#D4AF63] underline">
                      Refund Policy
                    </Link>
                    .
                  </span>
                </label>

                {errorMsg && (
                  <div className="text-[11px] text-red-400">{errorMsg}</div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] disabled:opacity-60 text-[#0E0D0C] font-semibold py-3 rounded-xl text-xs transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? "Sending to Owner..." : "Submit Customized Look to Owner"}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
