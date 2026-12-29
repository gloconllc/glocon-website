import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, CtaBand } from "@/components/ui";
import { consulting } from "@/lib/consulting";

export const metadata: Metadata = {
  title: "Consulting: AI, business intelligence, data governance, cybersecurity, technology, and vendor selection",
  description:
    "Find the consultant you need: AI strategy, AI agents and custom apps, business intelligence, data governance and data catalogs, cybersecurity, IT strategy, vendor selection and negotiation, and tourism analytics. GloCon Solutions, Saint Louis, Missouri and Laguna Beach, California.",
  alternates: { canonical: "/consulting" },
};

export default function ConsultingIndex() {
  return (
    <>
      <PageHero
        eyebrow="Consulting"
        title="Whatever you need, start here"
        lead="One firm for AI, business intelligence, data, cybersecurity, technology, and vendor decisions. Pick the help you are looking for to see what we do and an example of each."
      />
      <section className="band">
        <div className="wrap grid-2">
          {consulting.map((c) => (
            <Link key={c.slug} href={`/consulting/${c.slug}`} className="card cap-card" style={{ display: "grid", gap: 12, alignContent: "start", textDecoration: "none", color: "inherit" }}>
              <span className="t-label">{c.search}</span>
              <h2 className="t-title">{c.h1}</h2>
              <p className="muted">{c.services.map((s) => s.name).join(", ")}.</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand title="Not sure which one fits?" lead="Describe the problem. We will tell you which practice applies, or whether you need us at all." />
    </>
  );
}
