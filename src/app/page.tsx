import Link from "next/link";
import HeroField from "@/components/HeroField";
import Counter from "@/components/Counter";
import MiniViz from "@/components/MiniViz";
import Reveal from "@/components/Reveal";
import SegmentDotPlot from "@/components/charts/SegmentDotPlot";
import { Eyebrow, SectionHead, CtaBand } from "@/components/ui";
import { capabilities, results, resultsNote, steps, pathway } from "@/lib/content";
import { insights } from "@/lib/insights";
import { consulting, consultingFor } from "@/lib/consulting";

const sizes = [
  {
    label: "Focused fix",
    title: "One report, one dashboard, one automation",
    body: "Bring us the single problem that is slowing your team down. We scope it in one conversation and solve that first.",
  },
  {
    label: "Defined project",
    title: "A build with a written scope",
    body: "A dashboard suite, a data pipeline, an AI pilot, or a security assessment, with milestones and a clear finish line.",
  },
  {
    label: "Ongoing partner",
    title: "Your standing BI and technology team",
    body: "Monthly analytics, reporting, and technology support for organizations that need the function without the headcount.",
  },
];

const faqs = [
  {
    q: "What does GloCon Solutions do?",
    a: "GloCon Solutions is a minority-owned consultancy in Saint Louis, Missouri and Laguna Beach, California. We help organizations structure and govern their data, adopt AI safely, strengthen cybersecurity, and choose the right technology vendors, then turn that work into reporting leaders can act on.",
  },
  {
    q: "Who founded GloCon Solutions?",
    a: "John Picou and Michael Stewart. John leads business intelligence, data architecture, and AI, and serves on the International Board of Directors of the Travel and Tourism Research Association and on the GWTTRA board. Michael leads cybersecurity and risk, with six years leading IT security at a national telecommunications provider, and is a Certified Third Party Risk Professional.",
  },
  {
    q: "Can GloCon help us adopt AI safely?",
    a: "Yes. We start with an AI readiness assessment, score every opportunity for value and effort, then roll out tools with written guardrails, permissions, and hands-on training. We work across Claude, ChatGPT, Microsoft Copilot, Google Gemini, and Perplexity.",
  },
  {
    q: "Can GloCon build an AI assistant or make our website easier for AI to find?",
    a: "Yes. We build AI assistants that answer from your own documents and data, set up ChatGPT, Claude, and Copilot for business use, run and measure ads inside ChatGPT, and improve how search engines and AI assistants find and cite your website.",
  },
  {
    q: "Can GloCon build custom AI agents and apps?",
    a: "Yes. We build agents and applications that automate processes, workflows, and selections, from a personal executive assistant to data catalog and governance agents and customer-facing apps. Each decision is scored with statistical methods and proven algorithms, carries a confidence level, and goes to a person when the evidence is not strong enough.",
  },
  {
    q: "Does GloCon build AI strategies for destination marketing organizations?",
    a: "Yes. We take destination organizations from curious about AI to running it every day: a readiness assessment, an organization-wide strategy, a governed data foundation, and a set of agents, each owning one job, such as data requests, board reports, event impact, group leads, and visitor questions.",
  },
  {
    q: "Do you offer cybersecurity assessments?",
    a: "Yes. We review controls such as multifactor sign-in, patching, backups, and access, map them to the frameworks your industry answers to, and build a plan leadership can follow and fund.",
  },
  {
    q: "Do you take small projects?",
    a: "Yes. Many engagements start with one report, one dashboard fix, or one automation. We scope the smallest step that answers your question, then grow only when it earns its place.",
  },
  {
    q: "What does an engagement cost?",
    a: "It depends on scope. After a first conversation we quote a fixed scope or an hourly estimate, and we tell you plainly what can be done within your budget.",
  },
  {
    q: "Which platforms do you work with?",
    a: "Microsoft 365, Azure, AWS, Microsoft Fabric, Snowflake, Power Automate, and modern web and analytics stacks. We work with what you already own before recommending anything new.",
  },
  {
    q: "Will you name our organization in your marketing?",
    a: "Only with your written approval. We describe our work by capability unless you tell us otherwise.",
  },
  {
    q: "How do we get started?",
    a: "Call or email either founder, or send a note through the contact page. Tell us the decision your data needs to support, and we will take it from there.",
  },
];

export default function Home() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />

      {/* Hero */}
      <section className="dark hero">
        <div className="wrap hero-copy">
          <Eyebrow>Business intelligence, AI, and cybersecurity consultants</Eyebrow>
          <h1 className="t-display-xl">Data you can decide on.</h1>
          <p className="muted lead" style={{ fontSize: "clamp(17px, 1.4vw, 21px)", lineHeight: 1.6 }}>
            Two founders, one standard for evidence. We turn your data into decisions your leaders can defend, for projects of every size.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <Link href="/contact" className="btn btn-primary">Start a conversation</Link>
            <Link href="/d3-visualization" className="btn btn-secondary">See the data lab</Link>
            <Link href="/capabilities" className="btn btn-secondary">Capability statement</Link>
          </div>
        </div>
        <HeroField />
      </section>

      {/* Practices */}
      <section className="band">
        <div className="wrap">
          <SectionHead eyebrow="What we do" title="Seven practices. One connected system." />
          <div>
            {capabilities.map((c) => (
              <article key={c.slug} className="practice">
                <div style={{ display: "grid", gap: 16, maxWidth: 560 }}>
                  <h3 className="t-heading">{c.title}</h3>
                  <p className="muted">{c.summary}</p>
                  {c.example && <p className="example-note">{c.example}</p>}
                  <p><Link href={consultingFor(c.slug) ? `/consulting/${consultingFor(c.slug)!.slug}` : `/services#${c.slug}`} className="text-link">Learn more</Link></p>
                </div>
                <div className="practice-viz"><Reveal><MiniViz kind={c.slug} /></Reveal></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Find a consultant */}
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: 24 }}>
          <div style={{ display: "grid", gap: 12, maxWidth: 760 }}>
            <Eyebrow>Find the help you need</Eyebrow>
            <h2 className="t-heading">One firm for AI, data, security, technology, and vendor decisions</h2>
            <p className="muted">If you need someone to talk to and a strategy that works, start with the help you are looking for. Every page shows what we do and an example of each.</p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {consulting.map((c) => <Link key={c.slug} href={`/consulting/${c.slug}`} className="chip">{c.search.charAt(0).toUpperCase() + c.search.slice(1)}</Link>)}
          </div>
        </div>
      </section>

      {/* Delivery pathway */}
      <section className="dark band">
        <div className="wrap">
          <SectionHead eyebrow="What we deliver" title="Data first. Then AI, security, and the right partners." lead="Start at any stage. Each one makes the next one stronger." />
          <div className="grid-4">
            {pathway.map((p, i) => (
              <Link key={p.slug} href={`/deliverables#${p.slug}`} className="card" style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <p className="t-label">Stage {i + 1}</p>
                <h3 className="t-title">{p.stage}</h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 4 }}>{p.items.map((it) => <li key={it.name} className="muted">{it.name}</li>)}</ul>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 32 }}><Link href="/deliverables" className="btn btn-secondary">See every deliverable and opportunity</Link></p>
        </div>
      </section>

      {/* Every size */}
      <section className="band" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <SectionHead
            eyebrow="Big or small"
            title="We start where you are"
            lead="No job is too small to do well. Whether you need one number fixed or a full intelligence platform, you get the same founders and the same standard for evidence."
          />
          <div className="grid-3">
            {sizes.map((s) => (
              <div key={s.label} style={{ display: "grid", gap: 12, alignContent: "start", paddingTop: 24, borderTop: "2px solid var(--ink)" }}>
                <span className="t-label">{s.label}</span>
                <h3 className="t-heading">{s.title}</h3>
                <p className="muted">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="dark band">
        <div className="wrap">
          <SectionHead eyebrow="Track record" title="What our founders have delivered" />
          <div className="results-grid">
            {results.map((r) => (
              <div key={r.value + r.text} className="result">
                <span className="t-display" style={{ color: r.key ? "var(--signal)" : "var(--paper)", whiteSpace: "nowrap" }}><Counter value={r.value} /></span>
                <p>{r.text}</p>
                <span className="t-label">{r.sector}</span>
              </div>
            ))}
          </div>
          <p className="t-small" style={{ marginTop: 24 }}>{resultsNote}</p>
        </div>
      </section>

      {/* Data lab teaser */}
      <section className="band">
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "center" }}>
            <Eyebrow>Data lab</Eyebrow>
            <h2 className="t-display">See how we turn data into a decision</h2>
            <p className="muted">
              Explore interactive charts, agent decision tools, and impact calculators built with the same standards we use for clients: one question per view, a clear
              source, and nothing that breaks on a phone.
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}><Link href="/d3-visualization" className="btn btn-secondary">Open the data lab</Link><Link href="/ai-readiness" className="btn btn-secondary">Take the AI readiness self-check</Link></div>
          </div>
          <div className="plate" style={{ display: "grid", gap: 8 }}>
            <p className="t-title">Which visitor segments stay longest?</p>
            <p className="t-small">Sample data, average nights per stay.</p>
            <Reveal><SegmentDotPlot /></Reveal>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="band" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="Four steps from question to answer" />
          <ol className="grid-4" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {steps.map((s, i) => (
              <li key={s.title} style={{ display: "grid", gap: 12, alignContent: "start" }}>
                <span className="t-display" style={{ color: "var(--cobalt)" }}>{i + 1}</span>
                <h3 className="t-title">{s.title}</h3>
                <p className="muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Insights */}
      <section className="band">
        <div className="wrap">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "end", gap: 16, marginBottom: 48 }}>
            <div style={{ display: "grid", gap: 16, maxWidth: 760 }}>
              <Eyebrow>Insights</Eyebrow>
              <h2 className="t-display">Practical guidance from the work</h2>
            </div>
            <Link href="/insights" className="btn btn-secondary">All insights</Link>
          </div>
          <div className="grid-3">
            {insights.slice(0, 3).map((a) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className="card cap-card" style={{ display: "grid", gap: 12, alignContent: "start", textDecoration: "none", color: "inherit" }}>
                <span className="t-label">{a.label}</span>
                <h3 className="t-title">{a.title}</h3>
                <p className="muted">{a.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <Eyebrow>Questions</Eyebrow>
            <h2 className="t-display">Common questions</h2>
          </div>
          <div>
            {faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary className="t-title">{f.q}</summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us the decision your data needs to support."
        lead="We start every engagement with that question, then trace the data, the gaps, and the fastest path to an answer your leadership can defend."
      />
    </>
  );
}
