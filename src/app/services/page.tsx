import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import { capabilities, compliance, deliverables } from "@/lib/content";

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
        title="Six practices, one connected system"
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
          <div id="deliverables" style={{ display: "grid", gap: 24, marginTop: 48, scrollMarginTop: 96 }}>
            <div style={{ display: "grid", gap: 12, maxWidth: 760 }}>
              <p className="t-label">What we produce</p>
              <h2 className="t-display">The deliverables, and the skills behind them</h2>
              <p className="muted">These are the kinds of work our founders have built and presented. Each one combines several skills, and we bring all of them to your project.</p>
            </div>
            <div className="grid-3">
              {deliverables.map((d) => (
                <div key={d.title} className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
                  <h3 className="t-title">{d.title}</h3>
                  <p className="muted">{d.what}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{d.skills.map((k) => <span key={k} className="tag">{k}</span>)}</div>
                </div>
              ))}
            </div>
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
