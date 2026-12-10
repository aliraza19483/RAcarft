import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RA Craft — Custom Sofas, Jhumars & Dining in Telangana",
    short_name: "RA Craft",
    description:
      "Made-to-order bespoke sofas, designer jhumars, Burma teak dining tables, and AI room customization from our Hyderabad workshop.",
    start_url: "/",
    display: "standalone",
    background_color: "#0E0D0C",
    theme_color: "#D4AF63",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
