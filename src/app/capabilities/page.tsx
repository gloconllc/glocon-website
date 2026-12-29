import type { Metadata } from "next";
import { capabilities, people, results, resultsNote, compliance, contacts, fields } from "@/lib/content";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Capability statement",
  description: "GloCon Solutions capability statement: practices, industries, founder track record, and contacts.",
  alternates: { canonical: "/capabilities" },
};

export default function CapabilityStatement() {
  return (
    <section className="band capability">
      <div className="wrap" style={{ display: "grid", gap: 40, maxWidth: 1100 }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 16, alignItems: "end" }}>
          <div style={{ display: "grid", gap: 12 }}>
            <p className="t-label">Capability statement</p>
            <h1 className="t-display">GloCon Solutions, LLC</h1>
            <p className="muted lead">Minority-owned business intelligence, AI, and cybersecurity consultancy. Saint Louis, Missouri and Laguna Beach, California.</p>
          </div>
          <PrintButton />
        </div>
        <div className="grid-2">
          <div>
            <h2 className="t-title" style={{ marginBottom: 12 }}>Core practices</h2>
            <ul style={{ margin: 0, paddingLeft: 20 }}>{capabilities.map((c) => <li key={c.slug}><strong>{c.title}.</strong> <span className="muted">{c.summary}</span></li>)}</ul>
          </div>
          <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <div>
              <h2 className="t-title" style={{ marginBottom: 12 }}>Founder track record</h2>
              <ul style={{ margin: 0, paddingLeft: 20 }}>{results.map((r) => <li key={r.value + r.text}><strong>{r.value}</strong> {r.text} <span className="muted">({r.sector})</span></li>)}</ul>
              <p className="t-small" style={{ marginTop: 8 }}>{resultsNote}</p>
            </div>
            <div>
              <h2 className="t-title" style={{ marginBottom: 12 }}>Industries</h2>
              <p className="muted">{fields.map((f) => f.title).join("; ")}.</p>
            </div>
            <div>
              <h2 className="t-title" style={{ marginBottom: 12 }}>Compliance experience</h2>
              <p className="muted">{compliance.join(", ")}.</p>
            </div>
          </div>
        </div>
        <div className="grid-2">
          {people.map((p, i) => (
            <div key={p.name} className="card" style={{ display: "grid", gap: 8 }}>
              <h2 className="t-title">{p.name}</h2>
              {p.linkedin && <a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="text-link">{p.linkedin.replace("https://www.", "")}</a>}
              <p className="t-label">{p.tags.join(", ")}</p>
              <p>{p.short}</p>
              <p className="t-small">{contacts[i].phone} · {contacts[i].email}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
