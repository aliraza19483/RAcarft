"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  MessageCircle,
  ArrowDownRight,
  Sofa,
  LampCeiling,
  UtensilsCrossed,
  Gem,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import Hero3DShowcase from "@/components/Hero3DShowcase";
import SplashScreen from "@/components/SplashScreen";
import WelcomeCustomizationModal from "@/components/WelcomeCustomizationModal";
import CookieConsentBanner from "@/components/CookieConsentBanner";
import MotionReveal from "@/components/MotionReveal";
import CategoryCatalog from "@/components/CategoryCatalog";
import FabricLibrarySection from "@/components/FabricLibrarySection";
import AtelierMotionReel from "@/components/AtelierMotionReel";
import BespokeStudio from "@/components/BespokeStudio";
import AIRoomVisualizer from "@/components/AIRoomVisualizer";
import AIConcierge from "@/components/AIConcierge";
import TelanganaDeliveryEstimator from "@/components/TelanganaDeliveryEstimator";
import WorkshopSection from "@/components/WorkshopSection";
import EnquiryFormSection from "@/components/EnquiryFormSection";
import FAQSection from "@/components/FAQSection";
import { CATEGORIES, ProductCategory, buildWhatsAppLink } from "@/data/racraftData";

const CATEGORY_CARDS: {
  id: ProductCategory;
  icon: React.ReactNode;
  priceHint: string;
}[] = [
    { id: "sofa", icon: <Sofa className="w-5 h-5" />, priceHint: "From ₹36,000" },
    { id: "jhumar", icon: <LampCeiling className="w-5 h-5" />, priceHint: "From ₹14,000" },
    { id: "dining", icon: <UtensilsCrossed className="w-5 h-5" />, priceHint: "From ₹36,000" },
    { id: "artifact", icon: <Gem className="w-5 h-5" />, priceHint: "From ₹4,500" },
  ];

const HERO_ROTATING_LINES = [
  "Tailored to Your Home.",
  "Built in Telangana.",
  "Signed with Your Monogram.",
  "Crafted in Teak & Brass.",
];

export default function HomePage() {
  const { items: cartItems, setIsOpen: setCartOpen } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>("sofa");
  const [catalogCategory, setCatalogCategory] = useState<"all" | ProductCategory>("all");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setPhraseIdx((prev) => (prev + 1) % HERO_ROTATING_LINES.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleHeroCategoryClick = (cat: ProductCategory) => {
    setSelectedCategory(cat);
    setCatalogCategory(cat);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickWhatsApp = buildWhatsAppLink(
    "Hi racraft! I visited your website and want to enquire about custom furniture / lighting for my home in Telangana."
  );

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <SplashScreen />
      <WelcomeCustomizationModal />
      <CookieConsentBanner />
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0E0D0C]/85 backdrop-blur-md border-b border-[#2E2924]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#D4AF63] text-[#0E0D0C] font-serif font-bold text-sm flex items-center justify-center">
              RA
            </span>
            <span className="font-serif text-2xl font-bold tracking-tight text-[#F5EFE6]">
              RA Craft
            </span>
            <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-widest text-[#D4AF63] border border-[#2E2924] bg-[#171513] px-2.5 py-0.5 rounded-full">
              Telangana
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#B5AA99]">
            <a href="#visualizer" className="text-[#D4AF63] font-semibold hover:text-[#E3C582] transition flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Customize Room
            </a>
            <a href="#studio" className="hover:text-[#F5EFE6] transition">
              3D Studio
            </a>
            <a href="#catalog" className="hover:text-[#F5EFE6] transition">
              Collections
            </a>
            <a href="#fabrics" className="hover:text-[#F5EFE6] transition">
              Fabrics
            </a>
            <a href="#delivery" className="hover:text-[#F5EFE6] transition">
              Delivery
            </a>
            <a href="#workshop" className="hover:text-[#F5EFE6] transition">
              Workshop
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-1.5 bg-[#171513] hover:bg-[#1F1C19] border border-[#2E2924] hover:border-[#D4AF63] text-[#F5EFE6] text-xs font-semibold px-3.5 py-2 rounded-full transition cursor-pointer"
              title="Open Bespoke Room Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF63]" />
              <span className="hidden sm:inline">Cart</span>
              {cartItems.length > 0 && (
                <span className="ml-0.5 bg-[#D4AF63] text-[#0E0D0C] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>

            <a
              href="#enquire"
              className="hidden sm:inline-flex items-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#171513] border border-[#2E2924] text-[#F5EFE6] hover:border-[#D4AF63] transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#2E2924] bg-[#0E0D0C] px-4 py-3 space-y-1.5 text-sm"
          >
            {[
              { href: "#visualizer", label: "✨ Customize Room (AI)", gold: true },
              { href: "#studio", label: "3D Size & Monogram Studio" },
              { href: "#catalog", label: "Collections & 78+ Sofas" },
              { href: "#fabrics", label: "Upholstery Fabric Library" },
              { href: "#delivery", label: "Telangana Delivery" },
              { href: "#workshop", label: "Gajularamaram Workshop" },
              { href: "#enquire", label: "Request Custom Quote" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 rounded-xl transition ${
                  item.gold
                    ? "bg-[#D4AF63]/15 text-[#D4AF63] font-semibold"
                    : "text-[#F5EFE6] hover:bg-[#171513]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* 3D Hero Landing Section */}
        <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & CTA */}
            <div className="lg:col-span-5 space-y-5">
              <div className="animate-text-reveal inline-flex items-center gap-2 bg-[#171513] border border-[#D4AF63]/50 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#D4AF63]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Custom-Built • Upload Room &amp; Customize Live</span>
              </div>

              <h1 className="animate-text-reveal-delay-1 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F5EFE6] leading-[1.06] tracking-tight">
                Design &amp; Customize{" "}
                <span
                  key={phraseIdx}
                  className="animate-text-reveal text-[#D4AF63] italic block mt-1"
                >
                  {HERO_ROTATING_LINES[phraseIdx]}
                </span>
              </h1>

              <p className="animate-text-reveal-delay-2 text-sm sm:text-base text-[#B5AA99] leading-relaxed">
                Upload a photo of your room and customize{" "}
                <strong className="text-[#F5EFE6]">Sofa Fabric, Color, L-Shape Layout, Pillow Name Monograms, Center Tables &amp; Jhumars</strong>{" "}
                live—crafted to order at our{" "}
                <strong className="text-[#F5EFE6]">Hyderabad workshop</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#visualizer"
                  className="inline-flex items-center gap-2 bg-[#D4AF63] hover:bg-[#E3C582] text-[#0E0D0C] font-semibold px-6 py-3.5 rounded-xl shadow-lg transition text-sm"
                >
                  <Sparkles className="w-4 h-4" />
                  Upload Room &amp; Customize
                </a>
                <a
                  href="#studio"
                  className="inline-flex items-center gap-2 bg-[#171513] hover:bg-[#1F1C19] text-[#F5EFE6] border border-[#2E2924] hover:border-[#D4AF63] font-semibold px-5 py-3.5 rounded-xl transition text-sm"
                >
                  3D Size &amp; Monogram Studio
                  <ArrowDownRight className="w-4 h-4 text-[#D4AF63]" />
                </a>
              </div>

              {/* 3-Step Customization Highlight Strip */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <a
                  href="#visualizer"
                  className="p-2.5 rounded-xl bg-[#171513] border border-[#2E2924] hover:border-[#D4AF63]/60 transition"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF63]">
                    Step 01
                  </div>
                  <div className="text-xs font-semibold text-[#F5EFE6] mt-0.5">
                    Upload Room
                  </div>
                </a>
                <a
                  href="#visualizer"
                  className="p-2.5 rounded-xl bg-[#171513] border border-[#2E2924] hover:border-[#D4AF63]/60 transition"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF63]">
                    Step 02
                  </div>
                  <div className="text-xs font-semibold text-[#F5EFE6] mt-0.5">
                    Fabric &amp; Name
                  </div>
                </a>
                <a
                  href="#studio"
                  className="p-2.5 rounded-xl bg-[#171513] border border-[#2E2924] hover:border-[#D4AF63]/60 transition"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF63]">
                    Step 03
                  </div>
                  <div className="text-xs font-semibold text-[#F5EFE6] mt-0.5">
                    3D Size &amp; Order
                  </div>
                </a>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B5AA99] font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF63]" />
                  Backed by{" "}
                  <a
                    href="https://racontractor.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5EFE6] underline decoration-[#D4AF63]/60 hover:text-[#D4AF63]"
                  >
                    RA Contractor
                  </a>
                </span>
                <span>• Teak &amp; 40D HR Foam</span>
                <span>• Free Hyderabad Swatch Visit</span>
              </div>
            </div>

            {/* Right Interactive 3D Living Room Showcase */}
            <div className="lg:col-span-7">
              <Hero3DShowcase />
            </div>
          </div>

          {/* 4 Category Interactive Selector Strip */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORY_CARDS.map((card) => {
              const spec = CATEGORIES[card.id];
              const isSelected = selectedCategory === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleHeroCategoryClick(card.id)}
                  className={`group text-left p-5 rounded-2xl border transition cursor-pointer ${isSelected
                      ? "bg-[#1F1C19] text-[#F5EFE6] border-[#D4AF63] shadow-[0_0_25px_rgba(212,175,99,0.12)]"
                      : "bg-[#171513] hover:bg-[#1C1916] text-[#F5EFE6] border-[#2E2924] hover:border-[#D4AF63]/60"
                    }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSelected
                          ? "bg-[#D4AF63] text-[#0E0D0C]"
                          : "bg-[#24201C] text-[#D4AF63]"
                        }`}
                    >
                      {card.icon}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#0E0D0C] text-[#D4AF63] border border-[#2E2924]">
                      {card.priceHint}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold">{spec.name}</h3>
                  <p className="mt-1 text-xs line-clamp-2 text-[#B5AA99]">
                    {spec.tagline}
                  </p>
                  <div className="mt-3 text-xs font-semibold flex items-center gap-1 text-[#D4AF63]">
                    Explore Designs <ArrowDownRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Luxury Craft Marquee Ribbon */}
        <div className="overflow-hidden border-y border-[#2E2924] bg-[#141210] py-3.5 select-none">
          <div className="animate-marquee flex items-center gap-10 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF63]">
            <span>✦ Made-to-Order in Telangana</span>
            <span className="text-[#B5AA99]">✦ Custom Monogrammed Sofas</span>
            <span>✦ Hand-Blown Smoked Glass Jhumars</span>
            <span className="text-[#B5AA99]">✦ Burma Teak &amp; Brass Dining</span>
            <span>✦ Live WhatsApp Workshop Updates</span>
            <span className="text-[#B5AA99]">✦ Free Hyderabad Swatch Visit</span>
            <span>✦ Made-to-Order in Telangana</span>
            <span className="text-[#B5AA99]">✦ Custom Monogrammed Sofas</span>
            <span>✦ Hand-Blown Smoked Glass Jhumars</span>
            <span className="text-[#B5AA99]">✦ Burma Teak &amp; Brass Dining</span>
            <span>✦ Live WhatsApp Workshop Updates</span>
            <span className="text-[#B5AA99]">✦ Free Hyderabad Swatch Visit</span>
          </div>
        </div>

        {/* #1 Focus: AI Room Customization Visualizer (Right After Hero) */}
        <MotionReveal>
          <AIRoomVisualizer selectedCategory={selectedCategory} />
        </MotionReveal>

        {/* #2 Focus: Interactive 3D Bespoke Size & Monogram Studio */}
        <MotionReveal>
          <BespokeStudio
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </MotionReveal>

        {/* Curated Collections & All 78 Real Hyderabad Sofa Builds */}
        <MotionReveal>
          <CategoryCatalog
            activeCategory={catalogCategory}
            onChangeCategory={(cat) => {
              setCatalogCategory(cat);
              if (cat !== "all") setSelectedCategory(cat);
            }}
            onSelectFor3D={setSelectedCategory}
          />
        </MotionReveal>

        {/* Upholstery Fabric Library & Technical Swatch Guide */}
        <MotionReveal>
          <FabricLibrarySection />
        </MotionReveal>

        {/* Interactive Atelier Motion Reel */}
        <MotionReveal>
          <AtelierMotionReel onSelectFor3D={setSelectedCategory} />
        </MotionReveal>

        {/* AI Interior Concierge */}
        <MotionReveal>
          <AIConcierge />
        </MotionReveal>

        {/* Transparent Telangana Delivery Estimator */}
        <MotionReveal>
          <TelanganaDeliveryEstimator />
        </MotionReveal>

        {/* Inside Our Workshop & Live Making Updates */}
        <MotionReveal>
          <WorkshopSection />
        </MotionReveal>

        {/* 30-Second Bespoke Quote & Swatch Enquiry Form */}
        <MotionReveal>
          <EnquiryFormSection />
        </MotionReveal>

        {/* Telangana Buyer FAQs & FAQPage Schema */}
        <MotionReveal>
          <FAQSection />
        </MotionReveal>
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0A09] text-[#B5AA99] py-10 px-4 sm:px-6 lg:px-8 border-t border-[#2E2924]">
        <div className="max-w-7xl mx-auto space-y-6 text-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-serif text-xl font-bold text-[#F5EFE6]">RA Craft</span>
                <span>• A Bespoke Venture by</span>
                <a
                  href="https://racontractor.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF63] underline hover:text-white"
                >
                  RA Contractor
                </a>
              </div>
              <p className="text-[#B5AA99]">
                Mahadevpur Colony, Gajularamaram, Hyderabad, Telangana 500055 • +91 83748 97487 • racontractor35@gmail.com
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href="/custom-sofas-hyderabad" className="hover:text-[#D4AF63] transition">
                Custom Sofas Hyderabad
              </Link>
              <Link href="/designer-jhumars-hyderabad" className="hover:text-[#D4AF63] transition">
                Designer Jhumars
              </Link>
              <Link href="/custom-dining-tables-hyderabad" className="hover:text-[#D4AF63] transition">
                Dining Tables
              </Link>
              <a href="#visualizer" className="hover:text-[#D4AF63] transition">
                Customize Room
              </a>
              <a href="#fabrics" className="hover:text-[#D4AF63] transition">
                Fabrics
              </a>
              <a href="#workshop" className="hover:text-[#D4AF63] transition">
                Workshop
              </a>
              <Link href="/privacy-policy" className="hover:text-[#D4AF63] transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#D4AF63] transition">
                Terms &amp; Conditions
              </Link>
              <Link href="/cookies-policy" className="hover:text-[#D4AF63] transition">
                Cookies Policy
              </Link>
              <Link href="/refund-policy" className="hover:text-[#D4AF63] transition">
                Refund Policy
              </Link>
            </nav>
          </div>

          <div className="pt-4 border-t border-[#2E2924]/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#B5AA99]">
            <span>
              © 2026 RA Craft / RA Contractor. All product &amp; workshop images are copyright protected.
            </span>
            <span>
              AI Room Visualizer renders are indicative design previews; actual wood grain &amp; fabric dye lots may vary slightly.
            </span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Bar */}
      <a
        href={quickWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with RA Craft on WhatsApp"
        className="fixed bottom-4 right-4 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-[#0E0D0C] font-semibold px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full shadow-xl transition"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs sm:text-sm">
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Chat on WhatsApp</span>
        </span>
      </a>
    </div>
  );
}
