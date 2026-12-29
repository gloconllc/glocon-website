import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import Link from "next/link";
import { capabilities, compliance } from "@/lib/content";
import { consultingFor } from "@/lib/consulting";

export const metadata: Metadata = {
  title: "Services: business intelligence, data, AI, and cybersecurity consulting",
  description:
    "Business intelligence and analytics, data architecture and governance, AI strategy and enablement, custom AI agents and apps, cybersecurity and risk, IT strategy, vendor selection, and destination and tourism intelligence, with an example of each.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Seven practices, one connected system"
        lead="Pick one practice for a focused fix, or combine them for a full intelligence platform. Every engagement is led by a founder."
      />
      <section className="band">
        <div className="wrap" style={{ display: "grid", gap: 32 }}>
          {capabilities.map((c) => (
            <article key={c.slug} id={c.slug} className="card split" style={{ scrollMarginTop: 96 }}>
              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                                <h2 className="t-heading">{c.title}</h2>
                <p className="muted">{c.summary}</p>
                {c.example && <p className="example-note">{c.example}</p>}
                {consultingFor(c.slug) && <p><Link href={`/consulting/${consultingFor(c.slug)!.slug}`} className="text-link">More on {consultingFor(c.slug)!.search}</Link></p>}
              </div>
              <div>
                <p className="t-label" style={{ marginBottom: 12 }}>What we deliver</p>
                <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                  {c.deliverables.map((d) => (
                    <li key={d} style={{ padding: "12px 0", borderTop: "1px solid var(--line)" }}>{d}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <div id="deliverables" className="plate" style={{ display: "grid", gap: 12, marginTop: 48, scrollMarginTop: 96 }}>
            <p className="t-label">What we deliver</p>
            <h2 className="t-title">Data foundation, AI strategy, cybersecurity, and vendor selection</h2>
            <p className="muted">See the full path, the opportunities we find in each department, and the reports and tools we produce.</p>
            <p><a href="/deliverables" className="btn btn-secondary">View deliverables</a></p>
          </div>
          <div className="plate" style={{ display: "grid", gap: 16 }}>
            <p className="t-label">Compliance experience</p>
            <h2 className="t-heading">Frameworks we have worked within</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {compliance.map((x) => <span key={x} className="chip">{x}</span>)}
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which practice you need?" lead="Tell us the problem in plain terms. We will recommend the smallest step that solves it." />
    </>
  );
}
