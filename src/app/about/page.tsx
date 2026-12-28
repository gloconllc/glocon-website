import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
import { serviceAreas } from "@/lib/content";

export const metadata: Metadata = {
  title: "About GloCon Solutions",
  description:
    "GloCon stands for global connections. A minority-owned consultancy in Saint Louis, Missouri and Laguna Beach, California, connecting data, AI, and governance for leadership teams.",
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Evidence first", body: "Every number traces to a source and a period. If we cannot verify it, we say so." },
  { title: "Every client matters", body: "A small project gets the same care and the same founders as a large one." },
  { title: "Security by design", body: "Governance and protection are built in from the start, not added at the end." },
  { title: "Clear communication", body: "Plain language, honest timelines, and a clear next step in every update." },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="GloCon stands for global connections"
        lead="We are a minority-owned consultancy in Saint Louis, Missouri and Laguna Beach, California. We connect data, systems, and people so organizations can see clearly and act with confidence."
      />
      <section className="band">
        <div className="wrap">
          <SectionHead eyebrow="What we stand for" title="Four commitments in every engagement" />
          <div className="grid-4">
            {values.map((v) => (
              <div key={v.title} style={{ display: "grid", gap: 12, alignContent: "start", paddingTop: 24, borderTop: "2px solid var(--ink)" }}>
                <h3 className="t-title">{v.title}</h3>
                <p className="muted">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <p className="t-label">Public sector</p>
            <h2 className="t-display">Federal contract ready</h2>
            <p className="muted">GloCon Solutions is positioned to support government procurement in these service areas.</p>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {serviceAreas.map((s) => (
              <li key={s} style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>{s}</li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Let's connect." lead="Tell us about your organization and the question on your mind." />
    </>
  );
}
