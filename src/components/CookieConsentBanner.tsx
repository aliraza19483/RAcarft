"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";

export const COOKIE_CONSENT_KEY = "racraft_cookie_consent_v1";

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveChoice = (choice: "all" | "essential") => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, choice);
      window.dispatchEvent(new Event("racraft-consent-changed"));
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-20 sm:bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-40 rounded-2xl bg-[#171513] border border-[#2E2924] shadow-2xl p-4 text-xs text-[#B5AA99]"
    >
      <div className="flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />
        <div className="space-y-2.5">
          <p className="leading-relaxed">
            We use essential browser storage for your Bespoke Cart and optional analytics only with your consent. Read our{" "}
            <Link href="/cookies-policy" className="text-[#D4AF63] underline hover:text-[#F5EFE6]">
              Cookies Policy
            </Link>{" "}
            &amp;{" "}
            <Link href="/privacy-policy" className="text-[#D4AF63] underline hover:text-[#F5EFE6]">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => saveChoice("essential")}
              className="px-3.5 py-1.5 rounded-lg bg-[#24201C] hover:bg-[#2E2924] border border-[#2E2924] text-[#F5EFE6] font-medium transition cursor-pointer"
            >
              Essential Only
            </button>
            <button
              type="button"
              onClick={() => saveChoice("all")}
              className="px-3.5 py-1.5 rounded-lg bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] font-semibold transition cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
