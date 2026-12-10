import type { Metadata } from "next";
import SeoCategoryLanding from "@/components/SeoCategoryLanding";

export const metadata: Metadata = {
  title: "Custom Dining Tables in Hyderabad | Burma Teak & Italian Marble — RA Craft",
  description:
    "Bespoke 6-seater, 8-seater, live-edge teak, and Italian marble dining tables with brass inlay handcrafted in Hyderabad for Telangana homes.",
  alternates: { canonical: "/custom-dining-tables-hyderabad" },
};

export default function CustomDiningTablesHyderabadPage() {
  return (
    <SeoCategoryLanding
      category="dining"
      slug="custom-dining-tables-hyderabad"
      badge="Solid Teak & Marble • Telangana"
      h1="Custom Dining & Center Tables in Hyderabad"
      subtitle="Statement 6-seater, 8-seater, and round marble dining tables crafted with seasoned Burma Teak, smoked walnut, and brushed brass inlays—custom sized for apartments and villas across Hyderabad, Secunderabad, and Telangana."
      highlights={[
        "Heat & Stain-Sealed Italian Marble & Teak Tops",
        "Custom 4, 6, 8 & 10-Seater Floorplan Sizing",
        "Direct Workshop Pricing with Telangana Delivery",
      ]}
    />
  );
}
