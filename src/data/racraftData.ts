export type ProductCategory = "sofa" | "jhumar" | "dining" | "artifact";

export interface MaterialOption {
  id: string;
  name: string;
  subtitle: string;
  hex: string;
  roughness: number;
  metalness: number;
  priceDelta: number;
}

export interface ConfigOption {
  id: string;
  label: string;
  dimensions: string;
  priceDelta: number;
  leadDays: string;
}

export interface PersonalizationOption {
  id: string;
  label: string;
  note: string;
  priceDelta: number;
}

export interface CategorySpec {
  id: ProductCategory;
  name: string;
  tagline: string;
  basePriceMin: number;
  basePriceMax: number;
  configs: ConfigOption[];
  materials: MaterialOption[];
  personalizations: PersonalizationOption[];
  craftSpec: string;
}

export const WHATSAPP_NUMBER = "918374897487"; // Verified RA Contractor / racraft WhatsApp

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const CATEGORIES: Record<ProductCategory, CategorySpec> = {
  sofa: {
    id: "sofa",
    name: "Bespoke Sofas",
    tagline: "Seasoned teak frame, 40-density HR foam & stain-resistant upholstery.",
    basePriceMin: 36000,
    basePriceMax: 44000,
    craftSpec: "Kiln-dried Burma/Nilambur Teak frame • 40D HR Foam • 5-Year Frame Warranty",
    configs: [
      { id: "3-seater", label: "3-Seater Classic", dimensions: "84\" W × 36\" D × 32\" H", priceDelta: 0, leadDays: "14–18 Days" },
      { id: "l-shape", label: "L-Shape Sectional", dimensions: "108\" W × 68\" D × 32\" H", priceDelta: 22000, leadDays: "18–24 Days" },
      { id: "curved", label: "Curved Lounge Sofa", dimensions: "94\" W × 40\" D × 31\" H", priceDelta: 16000, leadDays: "18–22 Days" },
    ],
    materials: [
      { id: "emerald-velvet", name: "Nizam Emerald Velvet", subtitle: "Performance Stain-Guard", hex: "#234237", roughness: 0.78, metalness: 0.05, priceDelta: 2500 },
      { id: "ivory-boucle", name: "Deccan Ivory Bouclé", subtitle: "Textured Soft Weave", hex: "#EAE3D5", roughness: 0.9, metalness: 0.02, priceDelta: 4000 },
      { id: "terracotta-linen", name: "Warm Terracotta Linen", subtitle: "Breathable Belgian Blend", hex: "#A8573B", roughness: 0.85, metalness: 0.03, priceDelta: 0 },
      { id: "cognac-leather", name: "Cognac Saddle Suede", subtitle: "Scratch-Resistant Matte", hex: "#7A4428", roughness: 0.65, metalness: 0.08, priceDelta: 5500 },
    ],
    personalizations: [
      { id: "monogram-cushion", label: "Monogrammed Throw Cushions", note: "Subtle embroidered initials on 2 accent cushions", priceDelta: 1800 },
      { id: "brass-plate", label: "Engraved Brass Armrest Tag", note: "Custom family name or crest on brushed brass plate", priceDelta: 2200 },
      { id: "none", label: "Clean Minimal (No Branding)", note: "Pure tailored upholstery", priceDelta: 0 },
    ],
  },
  jhumar: {
    id: "jhumar",
    name: "Jhumar & Hanging Lights",
    tagline: "Hand-finished brass & smoked glass chandeliers scaled to your ceiling.",
    basePriceMin: 14000,
    basePriceMax: 19000,
    craftSpec: "Solid Spun Brass • Hand-blown Borosilicate Glass • Custom Drop-Rod Height",
    configs: [
      { id: "3-drop", label: "3-Drop Dining Cluster", dimensions: "24\" Dia × Adjustable 3–6 ft Drop", priceDelta: 0, leadDays: "10–14 Days" },
      { id: "5-tier", label: "5-Tier Grand Jhumar", dimensions: "36\" Dia × Adjustable 4–10 ft Drop", priceDelta: 14000, leadDays: "15–20 Days" },
      { id: "linear-bar", label: "Linear Dining Suspension", dimensions: "48\" L × 12\" W × Adjustable Drop", priceDelta: 8000, leadDays: "12–16 Days" },
    ],
    materials: [
      { id: "aged-brass", name: "Aged Antique Brass", subtitle: "Warm Satin Patina + Amber Glass", hex: "#C49A45", roughness: 0.28, metalness: 0.88, priceDelta: 0 },
      { id: "champagne-gold", name: "Champagne Gold & Clear", subtitle: "Brushed Metallic + Crystal Glow", hex: "#DFC27D", roughness: 0.22, metalness: 0.92, priceDelta: 2500 },
      { id: "matte-black", name: "Matte Charcoal & Smoked", subtitle: "Architectural Dark Finish", hex: "#2A2826", roughness: 0.45, metalness: 0.65, priceDelta: 1500 },
    ],
    personalizations: [
      { id: "warm-2700k", label: "2700K Warm Amber Glow", note: "Cozy evening dining & living ambience", priceDelta: 0 },
      { id: "dual-tone", label: "Dual-Tone Dimmable LED", note: "Switch Warm (2700K) to Soft White (3500K)", priceDelta: 1800 },
      { id: "ceiling-custom", label: "Double-Height Custom Rod", note: "Tailored cable/rod for 12–18 ft villa ceilings", priceDelta: 3000 },
    ],
  },
  dining: {
    id: "dining",
    name: "Designer Dining Tables",
    tagline: "Statement dining centerpieces crafted with teak, walnut & marble inlays.",
    basePriceMin: 42000,
    basePriceMax: 52000,
    craftSpec: "Solid Seasoned Hardwood • Heat & Stain-Sealed Top • Precision Joinery",
    configs: [
      { id: "6-seater", label: "6-Seater Statement", dimensions: "72\" L × 36\" W × 30\" H", priceDelta: 0, leadDays: "18–24 Days" },
      { id: "8-seater", label: "8-Seater Villa Grand", dimensions: "90\" L × 42\" W × 30\" H", priceDelta: 18000, leadDays: "21–28 Days" },
      { id: "round-4", label: "4-Seater Pedestal Round", dimensions: "48\" Dia × 30\" H", priceDelta: -6000, leadDays: "15–20 Days" },
    ],
    materials: [
      { id: "burma-teak", name: "Natural Burma Teak", subtitle: "Hand-rubbed Matte Oil", hex: "#7C4D2B", roughness: 0.55, metalness: 0.05, priceDelta: 0 },
      { id: "carrara-marble", name: "Carrara Marble & Brass", subtitle: "Sealed Stone Top + Teak Base", hex: "#ECE9E2", roughness: 0.25, metalness: 0.12, priceDelta: 12000 },
      { id: "smoked-walnut", name: "Smoked Dark Walnut", subtitle: "Deep Espresso Grain", hex: "#3D2B22", roughness: 0.5, metalness: 0.06, priceDelta: 4000 },
    ],
    personalizations: [
      { id: "brass-inlay", label: "Custom Brass Border Inlay", note: "Hand-inlaid brass line & corner family monogram", priceDelta: 4500 },
      { id: "edge-engrave", label: "Subtle Under-Rim Engraving", note: "Custom date or family name etched on brass strip", priceDelta: 2000 },
      { id: "none", label: "Pure Natural Edge", note: "Clean sculptural silhouette", priceDelta: 0 },
    ],
  },
  artifact: {
    id: "artifact",
    name: "Handcrafted Artifacts",
    tagline: "Sculptural brass vessels, console accents & modern Telangana-inspired decor.",
    basePriceMin: 4500,
    basePriceMax: 7500,
    craftSpec: "Sand-Cast Solid Brass & Marble • Hand-Patina Finish • Felt Base",
    configs: [
      { id: "console-pair", label: "Console Sculpture (Medium)", dimensions: "14\" H × 10\" W", priceDelta: 0, leadDays: "7–10 Days" },
      { id: "foyer-tall", label: "Foyer Statement Piece", dimensions: "26\" H × 12\" W", priceDelta: 4500, leadDays: "10–14 Days" },
      { id: "dining-center", label: "Dining Centerpiece Set", dimensions: "18\" L × 8\" H", priceDelta: 2200, leadDays: "7–10 Days" },
    ],
    materials: [
      { id: "antique-brass", name: "Antique Hammered Brass", subtitle: "Artisan Gold Patina", hex: "#B8864B", roughness: 0.32, metalness: 0.88, priceDelta: 0 },
      { id: "bidri-bronze", name: "Bidri-Inspired Dark Bronze", subtitle: "Matte Charcoal & Silver Tone", hex: "#2E2E30", roughness: 0.42, metalness: 0.78, priceDelta: 1200 },
      { id: "travertine-gold", name: "Travertine Stone & Gold", subtitle: "Natural Stone + Brass Ring", hex: "#D6CBB8", roughness: 0.65, metalness: 0.25, priceDelta: 1800 },
    ],
    personalizations: [
      { id: "base-plaque", label: "Custom Gift / Housewarming Plaque", note: "Engraved brass base plate for gifting", priceDelta: 800 },
      { id: "none", label: "Artisan Signature Mark", note: "Standard racraft workshop hallmark", priceDelta: 0 },
    ],
  },
};

export interface TelanganaZone {
  id: string;
  name: string;
  pincodes: string;
  sofaDiningCost: string;
  jhumarArtifactCost: string;
  eta: string;
  installationNote: string;
}

export const TELANGANA_ZONES: TelanganaZone[] = [
  {
    id: "hyderabad-orr",
    name: "Hyderabad & ORR Belt (Gachibowli, Kokapet, Jubilee/Banjara Hills, Kondapur, Madhapur)",
    pincodes: "500001 – 500099",
    sofaDiningCost: "₹999 – ₹1,499 (FREE on 2+ Item Combo)",
    jhumarArtifactCost: "₹399 – ₹699 (FREE on 2+ Item Combo)",
    eta: "Same-Day Dispatch after QC",
    installationNote: "White-glove placement + Jhumar electrician coordination available.",
  },
  {
    id: "secunderabad-east",
    name: "Secunderabad, Kompally, Uppal & Sainikpuri",
    pincodes: "500003, 500014, 500039, 500094",
    sofaDiningCost: "₹1,199 – ₹1,699 (FREE on 2+ Item Combo)",
    jhumarArtifactCost: "₹450 – ₹750 (FREE on 2+ Item Combo)",
    eta: "Same-Day / Next-Day",
    installationNote: "White-glove placement + home swatch visit available.",
  },
  {
    id: "warangal-karimnagar",
    name: "Warangal, Hanamkonda, Karimnagar & Siddipet",
    pincodes: "506xxx, 505xxx, 502xxx",
    sofaDiningCost: "₹2,200 – ₹3,200 (At Actuals)",
    jhumarArtifactCost: "₹650 – ₹1,100 (Foam-Crated Safe Transit)",
    eta: "1–2 Days Transit",
    installationNote: "Dedicated tempo/crate shipping with video installation guide.",
  },
  {
    id: "rest-telangana",
    name: "Nizamabad, Khammam, Nalgonda & Rest of Telangana",
    pincodes: "503xxx, 507xxx, 508xxx, 504xxx",
    sofaDiningCost: "₹2,500 – ₹3,800 (At Actuals)",
    jhumarArtifactCost: "₹750 – ₹1,250 (Insured Crate Transit)",
    eta: "2–3 Days Transit",
    installationNote: "Insured transit packaging; client pays actual transport.",
  },
];

export const WORKSHOP_STAGES = [
  {
    stage: "Stage 01",
    title: "Seasoned Wood & Frame",
    detail: "You receive a WhatsApp photo/video of your raw Burma Teak / metal frame with dimensions verified before foam goes on.",
    day: "Day 3–5",
  },
  {
    stage: "Stage 02",
    title: "40D HR Foam & Cushioning",
    detail: "High-resilience foam layering and pocket-spring check — zero sag guarantee.",
    day: "Day 8–10",
  },
  {
    stage: "Stage 03",
    title: "Upholstery, Brass & Monogram",
    detail: "Your chosen fabric, hand-stitching, brass inlay, or custom monogrammed cushions photographed in natural daylight.",
    day: "Day 12–16",
  },
  {
    stage: "Stage 04",
    title: "QC & White-Glove Dispatch",
    detail: "Final inspection at our Hyderabad workshop + protective wrap before loading for your Telangana address.",
    day: "Day 16–22",
  },
];
