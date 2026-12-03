import type { Metadata } from "next";
import { Sora, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Analytics } from "@vercel/analytics/next";

const sora = Sora({ subsets: ["latin"], weight: ["600"], variable: "--font-sora" });
const instrument = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-instrument" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-jetbrains" });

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
