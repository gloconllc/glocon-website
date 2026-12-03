import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, CtaBand } from "@/components/ui";
import { insights, getInsight } from "@/lib/insights";

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return { title: a.title, description: a.description, alternates: { canonical: `/insights/${a.slug}` } };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.published,
    author: { "@type": "Organization", name: "GloCon Solutions" },
    publisher: { "@type": "Organization", name: "GloCon Solutions, LLC" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero eyebrow={a.label} title={a.title} lead={a.description} />
      <section className="band">
        <div className="wrap">
          <article className="prose">
            {a.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2>{s.heading}</h2>}
                {s.paragraphs?.map((p) => <p key={p.slice(0, 30)}>{p}</p>)}
                {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
              </section>
            ))}
            {a.related && (
              <p style={{ marginTop: 48 }}>
                <Link href={a.related.href} className="btn btn-secondary">{a.related.label}</Link>
              </p>
            )}
          </article>
        </div>
      </section>
      <CtaBand title="Have a question like this?" lead="Bring it to us. Big or small, we will help you find the answer." />
    </>
  );
}
