import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import { people, results, resultsNote } from "@/lib/content";

export const metadata: Metadata = {
  title: "Leadership: John Picou and Michael Stewart",
  description:
    "GloCon Solutions co-founders pair data and AI architecture with cybersecurity and risk leadership, with more than 35 years of combined experience.",
  alternates: { canonical: "/experience" },
};

export default function Leadership() {
  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Two founders, one standard for evidence"
        lead="John and Michael pair data and AI architecture with cybersecurity and risk leadership, so every system we build is useful, governed, and secure."
      />
      <section className="band">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          {people.map((p) => (
            <article key={p.name} className="card" style={{ display: "grid", gap: 16, alignContent: "start" }}>
              <h2 className="t-heading">{p.name}</h2>
              {p.linkedin && <p><a href={p.linkedin} className="text-link" target="_blank" rel="noopener noreferrer">{p.name} on LinkedIn</a></p>}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
              </div>
              <p>{p.short}</p>
              <ul className="muted" style={{ margin: 0, paddingLeft: 20 }}>
                {p.creds.map((c) => <li key={c}>{c}</li>)}
              </ul>
              <details className="faq">
                <summary className="t-title">Read full bio</summary>
                <div style={{ display: "grid", gap: 16, marginTop: 8 }}>
                  {p.full.map((x) => <p key={x.slice(0, 24)}>{x}</p>)}
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>
      <section className="dark band">
        <div className="wrap">
          <h2 className="t-display" style={{ marginBottom: 48 }}>What our founders have delivered</h2>
          <div className="results-grid">
            {results.map((r) => (
              <div key={r.value + r.text} className="result">
                <span className="t-display" style={{ color: r.key ? "var(--signal)" : "var(--paper)", whiteSpace: "nowrap" }}>{r.value}</span>
                <p>{r.text}</p>
                <span className="t-label">{r.sector}</span>
              </div>
            ))}
          </div>
          <p className="t-small" style={{ marginTop: 24 }}>{resultsNote}</p>
        </div>
      </section>
      <CtaBand title="Work directly with the founders." lead="Every engagement is led by John or Michael, from the first conversation to delivery." />
    </>
  );
}
