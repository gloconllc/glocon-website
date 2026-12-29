import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
import { pathway, opportunities, aiPlatforms, deliverables } from "@/lib/content";

export const metadata: Metadata = {
  title: "What we deliver",
  description: "Data structuring, data dictionaries, governance, infrastructure, and integrity; AI strategy and enablement; cybersecurity strategy; and vendor selection. What GloCon Solutions brings to your organization.",
  alternates: { canonical: "/deliverables" },
};

export default function Deliverables() {
  return (
    <>
      <PageHero
        eyebrow="What we deliver"
        title="Data first. Then AI, security, and the right partners."
        lead="Our team brings a proven path: get the data right, put AI to work on it, protect it, and choose the products and services that fit. Start at any stage. Each one makes the next one stronger. Every deliverable here is work our founders build and run every day as hands-on technology and business intelligence leaders."
      />

      <section className="band">
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          <nav aria-label="Stages" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {pathway.map((p, i) => <a key={p.slug} href={`#${p.slug}`} className="chip">{i + 1}. {p.stage}</a>)}
          </nav>
          {pathway.map((p, i) => (
            <article key={p.slug} id={p.slug} className="plate" style={{ display: "grid", gap: 24, scrollMarginTop: 96 }}>
              <div style={{ display: "grid", gap: 8, maxWidth: 760 }}>
                <p className="t-label">Stage {i + 1}</p>
                <h2 className="t-display">{p.stage}</h2>
                <p className="muted lead">{p.lead}</p>
              </div>
              <div className="grid-3">
                {p.items.map((it) => (
                  <div key={it.name} className="card" style={{ display: "grid", gap: 8, alignContent: "start" }}>
                    <h3 className="t-title">{it.name}</h3>
                    <p className="muted">{it.what}</p>
                    {"example" in it && it.example && <p className="example-note">{it.example}</p>}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" }}>
                <span className="t-label" style={{ marginRight: 8 }}>Skills we bring</span>
                {p.skills.map((s) => <span key={s} className="tag">{s}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dark band">
        <div className="wrap">
          <SectionHead
            eyebrow="Opportunities"
            title="Where AI pays off, department by department"
            lead="These are the kinds of opportunities a readiness assessment uncovers. We score each one for value and effort, start with the quick wins, and plan the bigger changes in waves."
          />
          <div className="grid-3">
            {opportunities.map((o) => (
              <div key={o.area} className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <h3 className="t-title">{o.area}</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 6 }}>{o.items.map((x) => <li key={x} className="muted">{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap" style={{ display: "grid", gap: 24 }}>
          <SectionHead
            eyebrow="Platforms"
            title="Fluent across the AI tools your team already uses"
            lead="We build, train, and govern across the major AI platforms, and we help you pick the one that fits your work, your data, and your security needs."
          />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{aiPlatforms.map((a) => <span key={a} className="chip">{a}</span>)}</div>
        </div>
      </section>

      <section className="band" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <SectionHead eyebrow="What you receive" title="The reports and tools we produce" lead="Each stage ends in something your team can use and leadership can act on." />
          <div className="grid-3">
            {deliverables.map((d) => (
              <div key={d.title} className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <h3 className="t-title">{d.title}</h3>
                <p className="muted">{d.what}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{d.skills.map((k) => <span key={k} className="tag">{k}</span>)}</div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 32 }}><Link href="/ai-readiness" className="btn btn-secondary">Try the AI readiness self-check</Link></p>
        </div>
      </section>

      <CtaBand title="Start with one stage, or all four" lead="Tell us where you are today. We will show you the fastest path to data you trust and AI that works." />
    </>
  );
}
