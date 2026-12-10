import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions | RA Craft Hyderabad",
  description:
    "Terms of custom furniture & lighting manufacturing, indicative AI previews, pricing, warranty, and copyright at RA Craft Telangana.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms &amp; Conditions"
      badge="Bespoke Manufacturing Terms"
      lastUpdated="December 2026"
    >
      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          1. Custom Made-to-Order Craftsmanship
        </h2>
        <p>
          Every sofa, dining table, jhumar, and artifact showcased on <strong>RA Craft</strong> is
          custom-manufactured to order at our Gajularamaram, Hyderabad workshop. Because pieces are
          tailored to your chosen dimensions, fabric dye lot, and wood grain, slight natural
          variations in Burma/Nilambur Teak texture and hand-finished brass patina are inherent to
          authentic handcrafted work.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          2. Indicative Pricing &amp; AI Room Previews
        </h2>
        <p>
          Price ranges displayed on the website and estimates in the AI Room Visualizer / 3D Studio
          are indicative estimates. Final pricing is confirmed in writing on WhatsApp or invoice
          after verifying exact room dimensions, fabric grade, and Telangana delivery distance. AI
          Room Visualizer images are conceptual design previews and not exact photographic
          guarantees of lighting reflections or scale.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          3. Delivery &amp; Installation in Telangana
        </h2>
        <p>
          Standard delivery is currently available across Hyderabad and Telangana districts. Unless
          explicitly covered by an active written combo promotion, local transport/delivery charges
          are borne by the client at actuals based on distance and floor-access requirements.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          4. Structural Frame Warranty
        </h2>
        <p>
          Our bespoke sofas carry a <strong>5-year structural warranty</strong> on the seasoned
          hardwood frame against manufacturing defects or structural joint failure under normal
          indoor residential use. Cushion fabric wear, pet scratches, or water/chemical damage are
          excluded.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          5. Intellectual Property &amp; Image Copyright
        </h2>
        <p>
          All original workshop photography, bespoke product images, 3D configurations, and brand
          copy on this site are the property of <strong>RA Craft / RA Contractor</strong>.
          Unauthorized commercial reproduction, scraping, or redistribution is prohibited.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          6. Governing Law
        </h2>
        <p>
          These Terms are governed by the laws of India, with exclusive jurisdiction vested in the
          competent courts of <strong>Hyderabad, Telangana</strong>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
