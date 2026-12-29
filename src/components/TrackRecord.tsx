import Link from "next/link";
import Counter from "@/components/Counter";
import { results } from "@/lib/content";
import { consulting } from "@/lib/consulting";

// Highlights grouped by the practice they prove. perPillar limits how many show per group.
export default function TrackRecord({ perPillar }: { perPillar?: number }) {
  const order = ["business-intelligence-consultant", "data-governance-consultant", "ai-consultant", "ai-agent-development", "cybersecurity-consultant", "technology-strategy-consultant", "vendor-selection-consultant", "tourism-analytics-consultant"];
  return (
    <div style={{ display: "grid", gap: 48 }}>
      {order.map((slug) => {
        const c = consulting.find((x) => x.slug === slug)!;
        const items = results.filter((r) => r.slug === slug).slice(0, perPillar ?? 99);
        if (!items.length) return null;
        return (
          <div key={slug} style={{ display: "grid", gap: 16 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
              <h3 className="t-heading">{c.pillar}</h3>
              <Link href={`/consulting/${slug}`} className="text-link" style={{ color: "var(--signal)" }}>See this service</Link>
            </div>
            <div className="results-grid">
              {items.map((r) => (
                <div key={r.value + r.text} className="result">
                  <span className="t-display" style={{ color: r.key ? "var(--signal)" : "var(--paper)", whiteSpace: "nowrap" }}><Counter value={r.value} /></span>
                  <p>{r.text}</p>
                  <span className="t-label">{r.sector}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
