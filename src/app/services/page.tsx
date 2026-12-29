import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import { capabilities, compliance } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services: business intelligence, data, AI, and cybersecurity consulting",
  description:
    "Business intelligence and analytics, data architecture and governance, AI strategy and enablement, cybersecurity and risk, IT strategy, and destination and tourism intelligence.",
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
          {capabilities.map((c, i) => (
            <article key={c.slug} id={c.slug} className="card split" style={{ scrollMarginTop: 96 }}>
              <div style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <span className="t-label">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="t-heading">{c.title}</h2>
                <p className="muted">{c.summary}</p>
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
