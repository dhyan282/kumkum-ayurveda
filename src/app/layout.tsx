import type { Metadata, Viewport } from "next";
import { Eczar, Manrope, IBM_Plex_Mono, Tiro_Devanagari_Sanskrit } from "next/font/google";
import { site } from "@/site.config";
import "./globals.css";

/**
 * Type roles
 *  · Eczar — display. A serif with an Indian type-design lineage and flared,
 *    root-like stems. Chosen over a luxury-spa serif on purpose.
 *  · Manrope — body. Wide apertures, reads calmly at small sizes.
 *  · IBM Plex Mono — utility. Section labels, timings, dosha data: gives the
 *    page the precision of a dispensary ledger rather than a brochure.
 *  · Tiro Devanagari Sanskrit — set for the Sanskrit lines from the classics.
 */
const display = Eczar({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const sanskrit = Tiro_Devanagari_Sanskrit({
  subsets: ["latin", "devanagari"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-sanskrit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.seo.url),
  title: {
    default: site.seo.title,
    template: `%s · ${site.doctor.name}`,
  },
  description: site.seo.description,
  keywords: [
    "Ayurvedic doctor",
    "BAMS",
    "Panchakarma",
    "prakriti consultation",
    "Nadi Pariksha",
    site.contact.city,
  ],
  authors: [{ name: site.doctor.name }],
  openGraph: {
    type: "website",
    title: site.seo.title,
    description: site.seo.description,
    siteName: site.brand.name,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#F7F2E5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${body.variable} ${mono.variable} ${sanskrit.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
