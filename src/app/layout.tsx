import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { Analytics } from "@vercel/analytics/next";
import { consulting } from "@/lib/consulting";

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
    "GloCon Solutions is a minority-owned AI, business intelligence, data governance, and cybersecurity consulting firm in Saint Louis, Missouri and Laguna Beach, California. We build AI strategies, custom AI agents and apps, dashboards, data catalogs, security programs, and vendor selections for organizations of every size.",
  keywords: [
    "AI consultant", "AI strategy consultant", "AI agent development", "custom AI apps", "business intelligence consultant",
    "BI consultant", "data governance consultant", "data catalog", "data dictionary", "cybersecurity consultant",
    "third-party risk management", "IT strategy consultant", "Microsoft 365 consultant", "vendor selection consultant",
    "technology vendor negotiation", "tourism analytics consultant", "economic impact analysis", "minority-owned consulting firm",
    "Orange County consultant", "Saint Louis consultant", "GloCon Solutions",
  ],
  category: "Technology consulting",
  openGraph: {
    title: "GloCon Solutions | AI, BI, data, and cybersecurity consultants",
    description: "AI strategy, custom agents and apps, business intelligence, data governance, cybersecurity, and vendor selection for organizations of every size.",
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
  "Data catalogs", "Personal AI executive assistants", "Microsoft 365 administration", "Database administration", "Release management", "Quality assurance", "Project management", "Vendor negotiation", "Technology needs assessments",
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
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Consulting services",
        itemListElement: consulting.map((c) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: c.search, url: `${SITE}/consulting/${c.slug}`, description: c.answer },
        })),
      },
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
      knowsAbout: ["Business intelligence", "Data architecture", "Data governance", "AI strategy", "AI enablement", "AI agents and custom applications", "Statistical decision modeling", "Tourism analytics", "Economic impact analysis", "Geospatial analytics", "Database administration", "Predictive analytics", "Data engineering"],
      memberOf: [
        { "@type": "Organization", name: "Travel and Tourism Research Association (TTRA)", description: "International Board of Directors" },
        { "@type": "Organization", name: "GWTTRA", description: "Board member" },
      ],
      hasCredential: [
        { "@type": "EducationalOccupationalCredential", name: "MCSE: Data Management and Analytics (Microsoft)" },
        { "@type": "EducationalOccupationalCredential", name: "Executive Decision Making with Data Science (UC Berkeley Haas Executive Education)" },
        { "@type": "EducationalOccupationalCredential", name: "ITIL v3 Foundations" },
      ],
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
      knowsAbout: ["Cybersecurity", "IT security leadership", "Third-party risk management", "IT governance", "Release management", "Quality assurance", "Project management", "Threat detection", "Compliance programs", "Technology needs assessments"],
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
