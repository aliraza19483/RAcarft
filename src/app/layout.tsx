import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/CartDrawer";
import AnalyticsScripts from "@/components/AnalyticsScripts";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://racraft.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Custom Sofas, Jhumars, Dining Tables & Artifacts in Hyderabad & Telangana | RA Craft",
  description:
    "Made-to-order bespoke sofas with custom monogramming, designer jhumars, Burma teak & marble dining tables, and handcrafted artifacts in Hyderabad & Telangana. Upload your room for live AI styling. Backed by RA Contractor.",
  keywords: [
    "custom sofa Hyderabad",
    "bespoke furniture Telangana",
    "designer jhumar Hyderabad",
    "hanging lights Telangana",
    "custom dining table Hyderabad",
    "handcrafted artifacts Hyderabad",
    "monogrammed sofa India",
    "made to order furniture Gachibowli Kokapet Jubilee Hills",
    "RA Craft",
    "RA Contractor",
  ],
  alternates: {
    canonical: "/",
  },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "RA Craft",
    title: "RA Craft | Custom 3D & AI Bespoke Furniture & Jhumars — Telangana",
    description:
      "Upload your room photo, customize Sofa fabric, Pillows, Dining Table & Jhumar live with AI, and order directly from our Telangana workshop.",
    images: [
      {
        url: "/images/hero-sofa.jpg",
        width: 1376,
        height: 768,
        alt: "RA Craft Bespoke Emerald Velvet Sofa — Hyderabad & Telangana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RA Craft | Bespoke Sofas, Jhumars & Dining — Telangana",
    description:
      "Custom made-to-order furniture & designer lighting with live AI room preview in Telangana.",
    images: ["/images/hero-sofa.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  name: "RA Craft",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-sofa.jpg`,
  telephone: "+91-83748-97487",
  email: "racontractor35@gmail.com",
  priceRange: "₹₹–₹₹₹",
  description:
    "Made-to-order bespoke sofas, designer jhumars, dining tables, and handcrafted artifacts crafted for homes across Hyderabad and Telangana. Backed by RA Contractor.",
  parentOrganization: {
    "@type": "Organization",
    name: "RA Contractor",
    url: "https://racontractor.in/",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mahadevpur Colony, Gajularamaram",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    postalCode: "500055",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 17.5277311,
    longitude: 78.4174433,
  },
  hasMap:
    "https://www.google.com/maps/place/INfak+sofa+%26+furniture/@17.5277499,78.4171071,109m/data=!3m1!1e3!4m12!1m5!3m4!2zMTfCsDMxJzM5LjUiTiA3OMKwMjUnMDIuOCJF!8m2!3d17.527626!4d78.41745!3m5!1s0x3bcb8fbdba9464cb:0x4e7c925e237d8785!8m2!3d17.5277311!4d78.4174433!16s%2Fg%2F11md25qrhz?hl=en&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  areaServed: [
    "Hyderabad",
    "Secunderabad",
    "Gachibowli",
    "Kokapet",
    "Jubilee Hills",
    "Banjara Hills",
    "Warangal",
    "Karimnagar",
    "Nizamabad",
    "Khammam",
    "Telangana",
  ],
  sameAs: ["https://racontractor.in/"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#0E0D0C] text-[#F5EFE6] font-sans antialiased selection:bg-[#D4AF63]/30 selection:text-[#F5EFE6]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
        <AnalyticsScripts />
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
