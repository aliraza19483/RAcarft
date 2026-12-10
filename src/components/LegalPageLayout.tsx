import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, MapPin, Phone, Mail } from "lucide-react";

interface LegalPageLayoutProps {
  title: string;
  badge: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalPageLayout({
  title,
  badge,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1816] flex flex-col">
      <header className="bg-[#0E0D0C] text-[#F5EFE6] border-b border-[#2E2924] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#D4AF63] text-[#0E0D0C] font-serif font-bold text-sm flex items-center justify-center">
              RA
            </span>
            <span className="font-serif text-xl font-bold tracking-tight">RA Craft</span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF63] hover:text-[#E3C582] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8 pb-6 border-b border-[#E6DFD3]">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A6B2F]">
            <ShieldCheck className="w-3.5 h-3.5" />
            {badge}
          </span>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#1A1816]">
            {title}
          </h1>
          <p className="mt-2 text-xs text-[#6B6156]">Last Updated: {lastUpdated}</p>
        </div>

        <article className="space-y-6 text-sm sm:text-base text-[#3A342E] leading-relaxed">
          {children}
        </article>

        {/* Verified Business & Grievance Officer Details */}
        <aside className="mt-12 rounded-2xl bg-white border border-[#E6DFD3] p-6 space-y-3 shadow-sm">
          <h2 className="font-serif text-lg font-semibold text-[#1A1816]">
            Business &amp; Grievance Contact Details
          </h2>
          <p className="text-xs text-[#5C5349]">
            <strong>RA Craft</strong> — A Bespoke Furniture &amp; Lighting Venture backed by{" "}
            <a
              href="https://racontractor.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9A6B2F] underline hover:text-[#1A1816]"
            >
              RA Contractor
            </a>
            .
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#3A342E] pt-1">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" />
              <span>Mahadevpur Colony, Gajularamaram, Hyderabad, Telangana 500055</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#9A6B2F] shrink-0" />
              <span>+91 83748 97487</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#9A6B2F] shrink-0" />
              <span>racontractor35@gmail.com</span>
            </div>
          </div>
        </aside>
      </main>

      <footer className="bg-[#0B0A09] text-[#B5AA99] py-6 px-4 border-t border-[#2E2924] text-xs">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <span>© 2026 RA Craft / RA Contractor. All rights reserved.</span>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" className="hover:text-[#D4AF63]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D4AF63]">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookies-policy" className="hover:text-[#D4AF63]">
              Cookies Policy
            </Link>
            <Link href="/refund-policy" className="hover:text-[#D4AF63]">
              Refund Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
