import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHead, CtaBand } from "@/components/ui";
import Reveal from "@/components/Reveal";
import DemandLines from "@/components/charts/DemandLines";

export const metadata: Metadata = {
  title: "For destination organizations, tourism districts, and entertainment venues",
  description:
    "Board-ready tourism reporting, lodging and visitor dashboards, economic impact studies, and AI strategy and AI agent systems for destination marketing organizations, tourism improvement districts, and entertainment districts, sized for small teams and budgets.",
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
  { title: "AI strategy and agents", what: "An AI strategy for the whole organization and a set of agents, each owning one job, from data requests to board reports and visitor questions." },
  { title: "AI for small teams", what: "A readiness check, a short list of safe quick wins, and hands-on training so a small staff can draft, summarize, and report faster." },
  { title: "Data and vendor guidance", what: "Clear definitions for every metric, connected data sources, and side-by-side vendor comparisons before you renew or buy." },
  { title: "Training and adoption", what: "Hands-on sessions where staff build working prompts, templates, and automations for their own jobs." },
  { title: "AI search visibility", what: "Make your destination easy for ChatGPT, Gemini, Claude, Perplexity, and Google to find, cite, and recommend to travelers." },
];

// An AI operating model for destination organizations: one strategy, a set of agents, each owning one job.
const aiPath = [
  { title: "Readiness and strategy", what: "Interviews with every department, a readiness score, and an AI strategy that names the jobs worth automating first." },
  { title: "Data foundation", what: "Lodging, visitor, spending, partner, and campaign data connected and defined once, so every agent reads the same numbers." },
  { title: "Agents, one job each", what: "A coordinated set of agents, each owning a single operational job, with a person approving what goes out." },
  { title: "Guardrails, training, and results", what: "Written AI policy, hands-on staff training, and a monthly view of hours returned and work completed." },
];

const agentJobs = [
  { title: "Research and data requests", what: "Answers staff and partner data questions from approved sources and cites each one." },
  { title: "Board and partner reporting", what: "Assembles the monthly board report and partner report cards from live data, ready for review." },
  { title: "Event and convention impact", what: "Estimates attendance, room nights, and spending for each event as soon as it is booked." },
  { title: "Sales and group leads", what: "Scores and routes meeting and group leads, and drafts the first response for a seller to approve." },
  { title: "Content and listings", what: "Keeps partner listings, event calendars, and visitor content current in the brand voice." },
  { title: "Visitor questions", what: "Answers traveler questions from your own content, on your site, around the clock." },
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

      <section className="band" id="ai-strategy" style={{ scrollMarginTop: 96 }}>
        <div className="wrap" style={{ display: "grid", gap: 48 }}>
          <SectionHead
            eyebrow="AI strategy for destinations"
            title="From curious about AI to running it every day"
            lead="We build an AI strategy for destination organizations and the system that carries it out: one plan, a shared data foundation, and a set of agents, each owning one operational job. Your team approves what matters, and every result is measured."
          />
          <ol className="agent-steps">
            {aiPath.map((s, i) => (
              <li key={s.title} className="agent-step">
                <span className="agent-num" aria-hidden="true">{i + 1}</span>
                <h3 className="t-title">{s.title}</h3>
                <p className="t-small">{s.what}</p>
              </li>
            ))}
          </ol>
          <div style={{ display: "grid", gap: 16 }}>
            <h3 className="t-heading">Jobs an agent can own at a destination organization</h3>
            <div className="grid-3">
              {agentJobs.map((a) => (
                <div key={a.title} className="card" style={{ display: "grid", gap: 8, alignContent: "start" }}>
                  <h4 className="t-title">{a.title}</h4>
                  <p className="muted">{a.what}</p>
                </div>
              ))}
            </div>
          </div>
          <p><Link href="/consulting/ai-agent-development" className="text-link">How we build agents and score their decisions</Link></p>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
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
