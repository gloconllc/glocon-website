import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Analytics } from "@vercel/analytics/next";

// Fonts are self-hosted (SIL Open Font License) so builds never depend on downloading from Google Fonts.
const sora = localFont({ src: [{ path: "./fonts/sora-latin-600-normal.woff2", weight: "600", style: "normal" }], variable: "--font-sora", display: "swap" });
const instrument = localFont({
  src: [
    { path: "./fonts/instrument-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/instrument-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-instrument",
  display: "swap",
});
const jetbrains = localFont({ src: [{ path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" }], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gloconsolutions.com"),
  title: {
    default: "GloCon Solutions | Business intelligence, AI, and cybersecurity",
    template: "%s | GloCon Solutions",
  },
  description:
    "GloCon Solutions is a minority-owned consultancy in Laguna Beach, California, connecting data, AI, and governance so leadership teams can act on what their data shows.",
  openGraph: {
    title: "GloCon Solutions",
    description: "Business intelligence that tells the story behind the data.",
    url: "https://gloconsolutions.com",
    siteName: "GloCon Solutions",
    type: "website",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "GloCon Solutions, LLC",
  url: "https://gloconsolutions.com",
  description: "Business intelligence, data architecture, AI enablement, and cybersecurity consulting.",
  address: { "@type": "PostalAddress", addressLocality: "Laguna Beach", addressRegion: "CA", addressCountry: "US" },
  founder: [
    { "@type": "Person", name: "John Picou" },
    { "@type": "Person", name: "Michael Stewart" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
        <a href="#main" className="sr-only">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <Analytics />
      </body>
    </html>
  );
}
