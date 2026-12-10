import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy (DPDP Act Compliant) | RA Craft Hyderabad",
  description:
    "How RA Craft collects, processes, and protects your personal information under India's Digital Personal Data Protection Act, 2023.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      badge="DPDP Act 2023 Compliant"
      lastUpdated="December 2026"
    >
      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          1. Data Fiduciary &amp; Scope
        </h2>
        <p>
          This Privacy Policy explains how <strong>RA Craft</strong> (a bespoke furniture and
          lighting venture backed by <strong>RA Contractor</strong>, Gajularamaram, Hyderabad,
          Telangana 500055) collects, uses, and safeguards your personal data in accordance with
          India&apos;s <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          2. Only Necessary Personal Data Collected
        </h2>
        <p>We strictly follow data minimization and only collect what is needed to quote, design, and deliver your custom order:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Contact Details:</strong> Your name and phone / WhatsApp number.</li>
          <li><strong>Location:</strong> Your Telangana city or locality (e.g., Jubilee Hills, Kokapet, Warangal) for swatch visits and delivery estimation.</li>
          <li><strong>Design Specifications:</strong> Selected product category, fabric shade, custom dimensions, optional cushion monogram initials, and project notes.</li>
          <li><strong>Uploaded Room Photos (Optional):</strong> Only when you voluntarily upload a photo to our AI Room Visualizer.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          3. Purpose of Processing &amp; AI Room Visualizer
        </h2>
        <p>
          Your information is used solely to: (a) generate custom quotes and schedule Hyderabad home swatch visits, (b) share live workshop progress photos on WhatsApp, and (c) coordinate Telangana delivery. Room photos uploaded to the AI Room Visualizer are processed via third-party AI inference APIs (Google Gemini / Cloudflare Workers AI) strictly to render your preview and are not sold or used for public advertising without explicit written permission.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          4. Your Rights Under the DPDP Act, 2023
        </h2>
        <p>As a Data Principal in India, you have the right to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Request confirmation and a summary of personal data held by us.</li>
          <li>Request correction, completion, or updating of inaccurate data.</li>
          <li>Withdraw your consent or request erasure of your enquiry data at any time (unless retention is required for an active warranty or tax/invoice obligation).</li>
        </ul>
        <p>
          To exercise these rights or raise a grievance, contact our Grievance Officer at{" "}
          <strong>racontractor35@gmail.com</strong> or <strong>+91 83748 97487</strong>.
        </p>
      </section>
    </LegalPageLayout>
  );
}
