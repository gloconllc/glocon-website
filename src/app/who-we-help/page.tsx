import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
import { audiences, industries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Who we help: destinations, public sector, nonprofits, and businesses",
  description:
    "GloCon Solutions serves destination and hospitality organizations, municipalities, nonprofits, healthcare, managed service providers, and growing businesses.",
  alternates: { canonical: "/who-we-help" },
};

export default function WhoWeHelp() {
  return (
    <>
      <PageHero
        eyebrow="Who we help"
        title="Organizations that need answers they can defend"
        lead="From a single nonprofit report to a citywide destination platform, we bring the same rigor to every client."
      />
      <section className="band">
        <div className="wrap">
          <div className="grid-3">
            {audiences.map((a) => (
              <div key={a.title} className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <h2 className="t-title">{a.title}</h2>
                <p className="muted">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="Industries" title="Where our experience comes from" />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {industries.map((x) => <span key={x} className="chip">{x}</span>)}
          </div>
        </div>
      </section>
      <CtaBand title="Your sector, your data, your decision." lead="Tell us what you need to know. We will show you how to get there." />
    </>
  );
}
