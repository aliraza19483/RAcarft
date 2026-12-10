import type { Metadata } from "next";
import SeoCategoryLanding from "@/components/SeoCategoryLanding";

export const metadata: Metadata = {
  title: "Custom Sofas in Hyderabad | Made-to-Order Sectionals & Velvet Sofas — RA Craft",
  description:
    "Order bespoke L-shape sectionals, curved bouclé lounges, Chesterfields, and monogrammed 3-seater sofas crafted in Gajularamaram, Hyderabad with Burma Teak & 40D HR foam.",
  alternates: { canonical: "/custom-sofas-hyderabad" },
};

export default function CustomSofasHyderabadPage() {
  return (
    <SeoCategoryLanding
      category="sofa"
      slug="custom-sofas-hyderabad"
      badge="Hyderabad Workshop-Direct • Gajularamaram"
      h1="Custom Made-to-Order Sofas in Hyderabad & Telangana"
      subtitle="Crafted from raw cloth, kiln-dried Burma Teak, and 40-Density HR foam at our Gajularamaram workshop. Customize length, L-shape direction, upholstery fabric, and cushion monogramming for Jubilee Hills, Banjara Hills, Kokapet, Gachibowli & all Telangana homes."
      highlights={[
        "Kiln-dried Burma / Nilambur Teak + 40D HR Foam",
        "Free Home Fabric Swatch Visit in Hyderabad",
        "4-Stage Live WhatsApp Workshop Photo Updates",
      ]}
    />
  );
}
