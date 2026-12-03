import Link from "next/link";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="t-label">{children}</p>;
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <section className="dark band" style={{ paddingTop: 80, paddingBottom: 80 }}>
      <div className="wrap" style={{ display: "grid", gap: 20, maxWidth: 1200 }}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="t-display" style={{ maxWidth: 860 }}>{title}</h1>
        {lead && <p className="muted lead">{lead}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 760, marginBottom: 48 }}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="t-display">{title}</h2>
      {lead && <p className="muted">{lead}</p>}
    </div>
  );
}

export function CtaBand({ title, lead }: { title: string; lead: string }) {
  return (
    <section className="dark band">
      <div className="wrap cta-grid">
        <div style={{ display: "grid", gap: 16 }}>
          <Eyebrow>Next step</Eyebrow>
          <h2 className="t-display">{title}</h2>
          <p className="muted lead">{lead}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
          <Link href="/contact" className="btn btn-primary">Start a conversation</Link>
          <Link href="/d3-visualization" className="btn btn-secondary">See the data lab</Link>
        </div>
      </div>
    </section>
  );
}
