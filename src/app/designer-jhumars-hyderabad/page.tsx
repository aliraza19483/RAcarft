import type { Metadata } from "next";
import SeoCategoryLanding from "@/components/SeoCategoryLanding";

export const metadata: Metadata = {
  title: "Designer Jhumars & Hanging Lights in Hyderabad | Custom Chandeliers — RA Craft",
  description:
    "Bespoke brass, smoked amber glass & double-height villa jhumars crafted to your exact ceiling drop in Hyderabad & Telangana. Backed by RA Contractor ceiling-load support.",
  alternates: { canonical: "/designer-jhumars-hyderabad" },
};

export default function DesignerJhumarsHyderabadPage() {
  return (
    <SeoCategoryLanding
      category="jhumar"
      slug="designer-jhumars-hyderabad"
      badge="Bespoke Lighting • Hyderabad & Telangana"
      h1="Designer Jhumars & Hanging Lights in Hyderabad"
      subtitle="Hand-finished solid spun brass and hand-blown smoked glass jhumars scaled to your exact ceiling height (from 9-ft apartment dining rooms to 18-ft Kokapet & Jubilee Hills duplex foyers). Backed by RA Contractor's in-house false-ceiling & electrical installation team."
      highlights={[
        "Custom 3-ft to 18-ft Ceiling Drop Rods",
        "2700K Warm Amber & Dual-Tone Dimmable LEDs",
        "In-House Ceiling-Load Support by RA Contractor",
      ]}
    />
  );
}
