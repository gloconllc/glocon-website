import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, CtaBand, SectionHead } from "@/components/ui";
import { consulting, getConsulting } from "@/lib/consulting";
import { results } from "@/lib/content";

const SITE = "https://gloconsolutions.com";

export function generateStaticParams() {
  return consulting.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getConsulting(slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.answer,
    keywords: [c.search, ...c.services.map((s) => s.name), "GloCon Solutions", "consultant", "Orange County", "Saint Louis"],
    alternates: { canonical: `/consulting/${c.slug}` },
    openGraph: { title: c.title, description: c.answer, url: `${SITE}/consulting/${c.slug}`, type: "website" },
  };
}

export default async function ConsultingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getConsulting(slug);
  if (!c) notFound();
  const url = `${SITE}/consulting/${c.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.h1,
        serviceType: c.search,
        description: c.answer,
        url,
        provider: { "@id": `${SITE}/#organization` },
        areaServed: [{ "@type": "Country", name: "United States" }],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: c.search,
          itemListElement: c.services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: `${s.what} ${s.example}` },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Consulting", item: `${SITE}/consulting` },
          { "@type": "ListItem", position: 3, name: c.search, item: url },
        ],
      },
    ],
  };
  const art = /^[AEIOU]/i.test(c.search) ? "an" : "a";
  const others = consulting.filter((o) => o.slug !== c.slug);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow={`Looking for ${art} ${c.search}?`} title={c.h1} lead={c.answer} />

      <section className="band">
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <p className="t-label">When to call us</p>
            <h2 className="t-heading">Signs you need this help</h2>
            <p className="muted">{c.lead}</p>
          </div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {c.signs.map((s) => <li key={s} style={{ padding: "14px 0", borderTop: "1px solid var(--line)" }}>{s}</li>)}
          </ul>
        </div>
      </section>

      <section className="band" style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <SectionHead eyebrow="What we do" title="Services, with an example of each" lead="Each example shows the kind of deliverable you receive. Client and employer names are withheld." />
          <div className="grid-3">
            {c.services.map((s) => (
              <article key={s.name} className="card" style={{ display: "grid", gap: 10, alignContent: "start" }}>
                <h3 className="t-title">{s.name}</h3>
                <p className="muted">{s.what}</p>
                <p className="example-note">{s.example}</p>
              </article>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", marginTop: 32 }}>
            <span className="t-label" style={{ marginRight: 8 }}>Tools and platforms</span>
            {c.tools.map((t) => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>
      </section>

      {results.some((r) => r.slug === c.slug) && (
        <section className="dark band">
          <div className="wrap" style={{ display: "grid", gap: 32 }}>
            <div style={{ display: "grid", gap: 12, maxWidth: 760 }}>
              <p className="t-label">Proof from our work</p>
              <h2 className="t-display">What we have already built</h2>
            </div>
            <div className="results-grid">
              {results.filter((r) => r.slug === c.slug).map((r) => (
                <div key={r.value + r.text} className="result">
                  <span className="t-display" style={{ color: r.key ? "var(--signal)" : "var(--paper)", whiteSpace: "nowrap" }}>{r.value}</span>
                  <p>{r.text}</p>
                  <span className="t-label">{r.sector}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band">
        <div className="wrap split">
          <div style={{ display: "grid", gap: 16, alignContent: "start" }}>
            <p className="t-label">Questions</p>
            <h2 className="t-display">Common questions</h2>
          </div>
          <div>
            {c.faqs.map((f) => (
              <details key={f.q} className="faq">
                <summary className="t-title">{f.q}</summary>
                <p className="muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ display: "grid", gap: 16 }}>
          <p className="t-label">More ways we help</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {others.map((o) => <Link key={o.slug} href={`/consulting/${o.slug}`} className="chip">{o.search}</Link>)}
          </div>
        </div>
      </section>

      <CtaBand title={`Talk with ${art} ${c.search} today`} lead="Tell us the decision or problem in plain terms. We will recommend the smallest step that solves it, at any size." />
    </>
  );
}
