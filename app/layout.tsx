import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Interior Designers & Builders in Hyderabad`,
    template: `%s | ${site.name}`,
  },
  description:
    "Hyderabad-based construction and interior design firm. Modular kitchens, wardrobes, false ceilings and turnkey interiors for homes and commercial spaces — from concept to key handover.",
  // Demo build: keep it out of Google so it doesn't compete with the client's real listing.
  robots: { index: false, follow: false },
  keywords: [
    "interior designers Hyderabad",
    "modular kitchen Hyderabad",
    "false ceiling Hyderabad",
    "turnkey interiors",
    "construction company Hyderabad",
    "wardrobes",
  ],
  openGraph: {
    type: "website",
    title: site.name,
    description: "Crafting spaces that inspire — construction & interiors in Hyderabad.",
    images: [{ url: "/images/living-dining.jpg", width: 1500, height: 974 }],
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E2E23",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  slogan: site.tagline,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/living-dining.jpg`,
  logo: `${site.url}/images/logo-green.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressRegion: "Telangana",
    addressCountry: "IN",
  },
  areaServed: "Hyderabad",
  sameAs: [`https://www.instagram.com/${site.instagram}`],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <noscript>
          <style>{`.pre{display:none}html:not([data-ready="true"]) body{overflow:auto}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
