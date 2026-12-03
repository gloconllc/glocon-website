import type { MetadataRoute } from "next";
import { insights } from "@/lib/insights";

const base = "https://gloconsolutions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/deliverables", "/destinations", "", "/services", "/who-we-help", "/d3-visualization", "/experience", "/about", "/contact", "/insights", "/capabilities", "/ai-readiness", "/privacy"];
  return [
    ...pages.map((p) => ({ url: `${base}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...insights.map((i) => ({ url: `${base}/insights/${i.slug}`, lastModified: i.published, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
