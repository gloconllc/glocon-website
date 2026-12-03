import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui";
import { insights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights: business intelligence, AI, and tourism data guidance",
  description: "Practical guidance on dashboards, AI readiness, automation, and destination economics from the GloCon Solutions founders.",
  alternates: { canonical: "/insights" },
};

export default function Insights() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Practical guidance from the work" lead="Short, useful reads on dashboards, data, AI, and destination intelligence." />
      <section className="band">
        <div className="wrap grid-2">
          {insights.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="card cap-card" style={{ display: "grid", gap: 12, alignContent: "start", textDecoration: "none", color: "inherit" }}>
              <span className="t-label">{a.label}</span>
              <h2 className="t-title">{a.title}</h2>
              <p className="muted">{a.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
