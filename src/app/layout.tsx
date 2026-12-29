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
  verification: { other: { "msvalidate.01": "288139F951825B50B10DE37CD47353D5" } },
  title: {
    default: "GloCon Solutions | Business intelligence, AI, and cybersecurity",
    template: "%s | GloCon Solutions",
  },
  description:
    "GloCon Solutions is a minority-owned consultancy in Saint Louis, Missouri and Laguna Beach, California, connecting data, AI, and governance so leadership teams can act on what their data shows.",
  openGraph: {
    title: "GloCon Solutions",
    description: "Business intelligence that tells the story behind the data.",
    url: "https://gloconsolutions.com",
    siteName: "GloCon Solutions",
    type: "website",
  },
};

const SITE = "https://gloconsolutions.com";
const expertise = [
  "Business intelligence", "Data architecture", "Data governance", "Data dictionaries", "Data quality",
  "Artificial intelligence strategy", "AI readiness assessment", "AI enablement and training", "Workflow automation", "Custom AI assistants and chatbots", "AI agents and custom applications", "Decision automation", "Statistical decision modeling", "AI search visibility", "ChatGPT, Claude, and Copilot implementation", "ChatGPT advertising and AI campaign measurement",
  "Cybersecurity strategy", "Cybersecurity governance", "Third-party risk management", "IT strategy", "Vendor selection",
  "Tourism and destination analytics", "Economic impact analysis",
];
const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "GloCon Solutions, LLC",
      alternateName: "GloCon Solutions",
      url: SITE,
      logo: `${SITE}/glocon-mark.png`,
      description:
        "Minority-owned consultancy in Saint Louis, Missouri and Laguna Beach, California, specializing in business intelligence, data architecture and governance, AI strategy and enablement, cybersecurity strategy, and vendor selection.",
      slogan: "Data you can decide on.",
      address: [
        { "@type": "PostalAddress", addressLocality: "Saint Louis", addressRegion: "MO", addressCountry: "US" },
        { "@type": "PostalAddress", addressLocality: "Laguna Beach", addressRegion: "CA", addressCountry: "US" },
      ],
      areaServed: [{ "@type": "AdministrativeArea", name: "Orange County, California" }, { "@type": "Country", name: "United States" }],
      email: "John.Picou@gloconsolutions.com",
      telephone: "+1-949-309-1826",
      knowsAbout: expertise,
      founder: [{ "@id": `${SITE}/#john-picou` }, { "@id": `${SITE}/#michael-stewart` }],
      employee: [{ "@id": `${SITE}/#john-picou` }, { "@id": `${SITE}/#michael-stewart` }],
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#john-picou`,
      name: "John Picou",
      jobTitle: "Co-founder, Business Intelligence, Data, and AI",
      worksFor: { "@id": `${SITE}/#organization` },
      url: `${SITE}/experience`,
      sameAs: ["https://www.linkedin.com/in/johnpicou/"],
      email: "John.Picou@gloconsolutions.com",
      knowsAbout: ["Business intelligence", "Data architecture", "Data governance", "AI strategy", "AI enablement", "AI agents and custom applications", "Statistical decision modeling", "Tourism analytics", "Economic impact analysis"],
      memberOf: { "@type": "Organization", name: "Travel and Tourism Research Association (TTRA)", description: "Board of Directors" },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Thunderbird School of Global Management" },
        { "@type": "CollegeOrUniversity", name: "Arizona State University" },
        { "@type": "CollegeOrUniversity", name: "Webster University" },
        { "@type": "CollegeOrUniversity", name: "Harris-Stowe State University" },
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE}/#michael-stewart`,
      name: "Michael Stewart",
      jobTitle: "Co-founder, Cybersecurity and Risk",
      worksFor: { "@id": `${SITE}/#organization` },
      url: `${SITE}/experience`,
      sameAs: ["https://www.linkedin.com/in/michaelstewart2/"],
      email: "Michael.stewart@gloconsolutions.com",
      knowsAbout: ["Cybersecurity", "IT security leadership", "Third-party risk management", "IT governance", "Release management"],
      hasCredential: { "@type": "EducationalOccupationalCredential", name: "Certified Third Party Risk Professional (CTPRP)" },
      knowsLanguage: ["English", "Spanish"],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Webster University" },
        { "@type": "CollegeOrUniversity", name: "Lindenwood University" },
        { "@type": "CollegeOrUniversity", name: "University of Missouri, Saint Louis" },
      ],
    },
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
