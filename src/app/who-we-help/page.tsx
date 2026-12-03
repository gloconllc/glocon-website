import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import { fields } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who we help: industries and opportunities",
  description:
    "How GloCon Solutions helps destinations and hospitality, healthcare, nonprofits, public sector, enterprise, agriculture, managed service providers, and small businesses.",
  alternates: { canonical: "/who-we-help" },
};

export default function WhoWeHelp() {
  return (
    <>
      <PageHero
        eyebrow="Who we help"
        title="Every field our founders have worked in"
        lead="Between them, John and Michael have delivered in more than 10 industries. Here is where that experience can help you next."
      />
      <section className="band">
        <div className="wrap">
          <nav aria-label="Industries on this page" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 48 }}>
            {fields.map((f) => <a key={f.slug} href={`#${f.slug}`} className="chip" style={{ textDecoration: "none", color: "var(--ink)" }}>{f.title}</a>)}
          </nav>
          <div>
            {fields.map((f) => (
              <article key={f.slug} id={f.slug} className="practice" style={{ scrollMarginTop: 96, alignItems: "start" }}>
                <div style={{ display: "grid", gap: 12, maxWidth: 560 }}>
                  <h2 className="t-heading">{f.title}</h2>
                  <p className="muted">{f.lead}</p>
                </div>
                <div>
                  <p className="t-label" style={{ marginBottom: 12 }}>Where we can help</p>
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {f.opportunities.map((o) => <li key={o} style={{ padding: "12px 0", borderTop: "1px solid var(--line)" }}>{o}</li>)}
                  </ul>
                  {f.slug === "destination-hospitality" && <p style={{ marginTop: 16 }}><a href="/destinations" className="text-link">See our work for destinations, districts, and venues</a></p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title="Do not see your field?" lead="If your question involves data, AI, or security, we can probably help. Ask us." />
    </>
  );
}
