import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
import Reveal from "@/components/Reveal";
import DemandLines from "@/components/charts/DemandLines";

export const metadata: Metadata = {
  title: "For destination organizations, tourism districts, and entertainment venues",
  description:
    "Board-ready tourism reporting, lodging and visitor dashboards, economic impact studies, and AI enablement for destination marketing organizations, tourism improvement districts, and entertainment districts, sized for small teams and budgets.",
  alternates: { canonical: "/destinations" },
};

const questions = [
  "Are more visitors coming, staying longer, and spending more?",
  "How did last week compare with last year and with nearby destinations?",
  "What is our marketing and our assessment actually returning?",
  "Which events and seasons move hotel demand, and by how much?",
  "What do we tell the board, the city, and our hotel partners this month?",
];

const offers = [
  { title: "Weekly destination pulse", what: "A clean weekly report and live dashboard built from the lodging, visitor, and spending data you already license, with a board-ready PDF and a short animated recap to share." },
  { title: "Board and city reporting", what: "One page per question, plain-language summaries that follow every filter, and every number traced to its source and period." },
  { title: "Assessment and district support", what: "Economic impact studies and performance reporting for tourism improvement and marketing district renewals, formations, and annual reports." },
  { title: "Event and venue impact", what: "Attendance, visitor origin, overnight stays, and spending for concerts, sports, festivals, and conventions, presented for sponsors, partners, and the city." },
  { title: "AI for small teams", what: "A readiness check, a short list of safe quick wins, and hands-on training so a small staff can draft, summarize, and report faster." },
  { title: "Data and vendor guidance", what: "Clear definitions for every metric, connected data sources, and side-by-side vendor comparisons before you renew or buy." },
];

export default function Destinations() {
  return (
    <>
      <PageHero
        eyebrow="Destinations, districts, and venues"
        title="Tourism data your board will actually read"
        lead="We build reporting for destination organizations, tourism districts, and entertainment venues: the weekly numbers, the story behind them, and the economic impact that keeps partners and funding aligned. Sized for small teams and tight budgets."
      />

      <section className="band">
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <h2 className="t-display">The questions we answer first</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 10 }}>{questions.map((q) => <li key={q} className="muted lead">{q}</li>)}</ul>
            <p className="muted">Our founders have built this reporting for destination organizations firsthand, and one of them serves on the International Board of Directors of the Travel and Tourism Research Association and on the GWTTRA board.</p>
          </div>
          <div className="plate" style={{ display: "grid", gap: 8 }}>
            <p className="t-title">How does leisure demand compare with group demand?</p>
            <p className="t-small">Sample data, occupancy share by segment, 24 months.</p>
            <Reveal><DemandLines /></Reveal>
          </div>
        </div>
      </section>

      <section className="dark band">
        <div className="wrap">
          <SectionHead eyebrow="What we deliver" title="Reporting, impact, and AI, built for tourism" lead="Start with one report. Add more only when it earns its place." />
          <div className="grid-3">
            {offers.map((o) => (
              <div key={o.title} className="card" style={{ display: "grid", gap: 10, alignContent: "start" }}>
                <h3 className="t-title">{o.title}</h3>
                <p className="muted">{o.what}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid-2" style={{ alignItems: "start" }}>
          <div className="plate" style={{ display: "grid", gap: 12 }}>
            <h2 className="t-title">Sized to your budget</h2>
            <p className="muted">Many destination organizations run with a small staff and a fixed assessment. We scope the smallest useful step, offer monthly options, and hand over documentation so your team owns the result.</p>
            <p><Link href="/contact" className="btn btn-primary">Start a conversation</Link></p>
          </div>
          <div className="plate" style={{ display: "grid", gap: 12 }}>
            <h2 className="t-title">Try the tools</h2>
            <p className="muted">Estimate what an event is worth to the local economy, or what one more night of stay adds in visitor spending.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/d3-visualization#event-impact" className="btn btn-secondary">Event impact calculator</Link>
              <Link href="/d3-visualization#one-more-night" className="btn btn-secondary">One more night calculator</Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Let's look at your numbers together" lead="Bring one question your board keeps asking. We will show you how we would answer it." />
    </>
  );
}
