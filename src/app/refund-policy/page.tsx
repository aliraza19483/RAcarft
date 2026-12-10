import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy | RA Craft Hyderabad",
  description:
    "Cancellation, custom order modification, transit damage repair, and refund terms for made-to-order RA Craft furniture.",
};

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Cancellation &amp; Refund Policy"
      badge="Custom Made-to-Order Terms"
      lastUpdated="December 2026"
    >
      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          1. Cancellations Before Production Starts
        </h2>
        <p>
          You may cancel or modify your custom order within <strong>24 hours</strong> of advance
          payment (provided timber cutting, fabric procurement, or brass fabrication has not yet
          started) for a <strong>100% refund</strong> to your original payment method within 5–7
          business days.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          2. Once Custom Fabrication Begins
        </h2>
        <p>
          Because every RA Craft sofa, dining table, or jhumar is custom-built to your exact room
          dimensions, fabric shade, and optional monogramming (with live WhatsApp progress photos
          shared at each stage), orders cannot be cancelled for a refund once frame assembly or
          upholstery cutting has commenced.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          3. Transit Damage or Manufacturing Defects
        </h2>
        <p>
          Please inspect your piece upon delivery in Telangana. If any transit damage or
          manufacturing defect is noticed, inform our team within <strong>48 hours</strong> with
          photos/video on WhatsApp (<strong>+91 83748 97487</strong>). We will repair, re-upholster,
          or replace the affected component at zero additional cost.
        </p>
      </section>
    </LegalPageLayout>
  );
}
