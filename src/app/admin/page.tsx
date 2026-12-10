"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, ArrowLeft, ShoppingBag, FileText, RefreshCw } from "lucide-react";
import { buildWhatsAppLink } from "@/data/racraftData";

interface CartOrderRecord {
  orderId: string;
  name: string;
  phone: string;
  city: string;
  pin?: string;
  createdAt: string;
  items: {
    id: string;
    roomLabel: string;
    roomImageDataUrl: string;
    sofaStyle: string;
    sofaFabric: string;
    pillowStyle: string;
    tableStyle: string;
    lightStyle: string;
    estimatedPrice: string;
    monogramText?: string;
  }[];
}

interface EnquiryRecord {
  referenceId: string;
  name: string;
  phone: string;
  categories: string[];
  city: string;
  pin?: string;
  preferredMode: string;
  budget: string;
  notes?: string;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<CartOrderRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [ordRes, enqRes] = await Promise.all([
        fetch("/api/cart-submit"),
        fetch("/api/enquiry"),
      ]);
      const ordJson = await ordRes.json();
      const enqJson = await enqRes.json();
      setOrders(ordJson.orders ?? []);
      setEnquiries(enqJson.enquiries ?? []);
    } catch {
      // ignore fetch errors
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0D0C] text-[#F5EFE6] p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2E2924] pb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-[#D4AF63] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to racraft Storefront
            </Link>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold">
              RA Craft Owner Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-[#B5AA99]">
              View every customer&apos;s customized room photo, fabric choices &amp; enquiries in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={loadData}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#171513] border border-[#2E2924] hover:border-[#D4AF63] text-xs font-semibold cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 text-[#D4AF63] ${loading ? "animate-spin" : ""}`} />
            Refresh Leads
          </button>
        </div>

        {/* Customized Room Cart Orders */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-serif font-semibold">
            <ShoppingBag className="w-5 h-5 text-[#D4AF63]" />
            <span>Customized Room Cart Submissions ({orders.length})</span>
          </div>

          {orders.length === 0 ? (
            <div className="bg-[#171513] border border-[#2E2924] rounded-2xl p-8 text-center text-sm text-[#B5AA99]">
              No room cart submissions yet. Test submitting a customized look from the AI Room Customizer!
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {orders.map((ord) => (
                <div
                  key={ord.orderId}
                  className="bg-[#171513] border border-[#2E2924] rounded-2xl p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2E2924] pb-3">
                    <div>
                      <span className="text-xs font-mono text-[#D4AF63]">{ord.orderId}</span>
                      <h3 className="text-base font-semibold">
                        {ord.name} • {ord.phone}
                      </h3>
                      <p className="text-xs text-[#B5AA99]">
                        {ord.city} {ord.pin ? `(${ord.pin})` : ""} •{" "}
                        {new Date(ord.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>
                    <a
                      href={buildWhatsAppLink(
                        `Hi ${ord.name}, thanks for your racraft customized room look (${ord.orderId})! Let's finalize swatches & pricing.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] text-[#0E0D0C] text-xs font-semibold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Call / WhatsApp Customer
                    </a>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {ord.items.map((it) => (
                      <div
                        key={it.id}
                        className="flex gap-3 bg-[#141210] border border-[#2E2924] rounded-xl p-3"
                      >
                        <img
                          src={it.roomImageDataUrl}
                          alt={it.roomLabel}
                          className="w-24 h-24 rounded-lg object-cover shrink-0 border border-[#2E2924]"
                        />
                        <div className="text-xs space-y-1">
                          <div className="font-semibold text-[#D4AF63]">{it.roomLabel}</div>
                          <div className="font-medium text-[#F5EFE6]">
                            {it.sofaStyle} ({it.sofaFabric})
                          </div>
                          <div className="text-[#B5AA99]">
                            Pillows: {it.pillowStyle} {it.monogramText ? `• "${it.monogramText}"` : ""}
                          </div>
                          <div className="text-[#B5AA99]">Table: {it.tableStyle}</div>
                          <div className="text-[#B5AA99]">Light: {it.lightStyle}</div>
                          <div className="font-bold text-[#F5EFE6]">{it.estimatedPrice}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quick Quote Enquiries */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-lg font-serif font-semibold">
            <FileText className="w-5 h-5 text-[#D4AF63]" />
            <span>Quick Quote Enquiries ({enquiries.length})</span>
          </div>

          {enquiries.length === 0 ? (
            <div className="bg-[#171513] border border-[#2E2924] rounded-2xl p-8 text-center text-sm text-[#B5AA99]">
              No quick quote enquiries yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {enquiries.map((enq) => (
                <div
                  key={enq.referenceId}
                  className="bg-[#171513] border border-[#2E2924] rounded-2xl p-5 space-y-2 text-xs"
                >
                  <div className="flex justify-between">
                    <span className="font-mono text-[#D4AF63]">{enq.referenceId}</span>
                    <span className="text-[#B5AA99]">
                      {new Date(enq.createdAt).toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="text-sm font-semibold">
                    {enq.name} • {enq.phone}
                  </div>
                  <div className="text-[#B5AA99]">
                    {enq.city} {enq.pin ? `(${enq.pin})` : ""} • {enq.budget}
                  </div>
                  <div className="text-[#F5EFE6]">
                    Items: {enq.categories.join(", ")} • Mode: {enq.preferredMode}
                  </div>
                  {enq.notes && <div className="text-[#B5AA99]">Notes: {enq.notes}</div>}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
