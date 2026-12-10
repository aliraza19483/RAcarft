import type { Metadata } from "next";
import LegalPageLayout from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Cookies & Local Storage Policy | RA Craft Hyderabad",
  description:
    "How RA Craft uses essential browser storage, consent preferences, third-party map embeds, and optional analytics.",
};

export default function CookiesPolicyPage() {
  return (
    <LegalPageLayout
      title="Cookies &amp; Storage Policy"
      badge="Transparency &amp; Consent"
      lastUpdated="December 2026"
    >
      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          1. Essential Browser Storage (Always Active)
        </h2>
        <p>
          RA Craft uses minimal browser storage solely to keep core site features working properly:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li><code>racraft_cart_v1</code> — Remembers items you add to your Bespoke Room Cart.</li>
          <li><code>racraft_cookie_consent_v1</code> — Saves your cookie preference (&ldquo;Accept All&rdquo; or &ldquo;Essential Only&rdquo;).</li>
          <li><code>racraft_welcome_seen_v1</code> — Ensures our welcome greeting appears only once per session.</li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          2. Optional Analytics &amp; Marketing Tracking
        </h2>
        <p>
          Non-essential tracking scripts (such as Google Analytics GA4 or Meta Pixel, when
          configured) remain <strong>disabled by default</strong> and only load if you explicitly
          click <strong>&ldquo;Accept All&rdquo;</strong> in our Cookie Consent banner.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1A1816]">
          3. Third-Party Embeds
        </h2>
        <p>
          Our Workshop section includes an embedded Google Maps preview to help you locate our
          Gajularamaram workshop. Interacting with the map may be subject to Google&apos;s own
          Privacy &amp; Cookie policies.
        </p>
      </section>
    </LegalPageLayout>
  );
}
