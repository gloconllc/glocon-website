"use client";

import { scaleLinear } from "d3";
import { vendorSpend } from "@/lib/sampleData";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const k = (n: number) => `$${Math.round(n / 1000)}K`;

export default function VendorConsolidation() {
  const W = 640, rowH = 58, m = { top: 32, right: 72, bottom: 16, left: 180 };
  const H = m.top + vendorSpend.length * rowH + m.bottom;
  const x = scaleLinear().domain([0, 50000]).range([m.left, W - m.right]);
  const before = vendorSpend.reduce((s, d) => s + d.before, 0), after = vendorSpend.reduce((s, d) => s + d.after, 0);
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="vc-t vc-d">
        <title id="vc-t">Annual technology spend before and after vendor consolidation, sample data</title>
        <desc id="vc-d">Total annual spend falls from {usd.format(before)} to {usd.format(after)}, a saving of {usd.format(before - after)}. Sample data.</desc>
        <g style={{ font: "600 12px var(--font-text)" }}>
          <rect x={m.left} y={6} width={12} height={12} rx={2} fill="var(--line-strong)" /><text x={m.left + 18} y={12} dy="0.32em" fill="var(--ink-muted)">Before</text>
          <rect x={m.left + 80} y={6} width={12} height={12} rx={2} fill="var(--cobalt)" /><text x={m.left + 98} y={12} dy="0.32em" fill="var(--ink-muted)">After</text>
        </g>
        {vendorSpend.map((d, i) => {
          const cy = m.top + i * rowH;
          return (
            <g key={d.category}>
              <text x={m.left - 12} y={cy + rowH / 2 - 2} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: "500 14px var(--font-text)" }}>{d.category}</text>
              <rect x={m.left} y={cy + 8} width={x(d.before) - m.left} height={16} rx={2} fill="var(--line-strong)" className="a-grow-x" style={{ ["--i" as string]: i } as React.CSSProperties} />
              <text x={x(d.before) + 8} y={cy + 16} dy="0.32em" fill="var(--ink-muted)" className="a-text" style={{ ["--i" as string]: i, font: "500 12px var(--font-mono)" } as React.CSSProperties}>{k(d.before)}</text>
              <rect x={m.left} y={cy + 28} width={x(d.after) - m.left} height={16} rx={2} fill="var(--cobalt)" className="a-grow-x" style={{ ["--i" as string]: i + 5 } as React.CSSProperties} />
              <text x={x(d.after) + 8} y={cy + 36} dy="0.32em" fill="var(--ink)" className="a-text" style={{ ["--i" as string]: i + 5, font: "600 12px var(--font-mono)" } as React.CSSProperties}>{k(d.after)} (−{k(d.before - d.after)})</text>
            </g>
          );
        })}
      </svg>
      <p className="t-title" style={{ marginTop: 12 }}>{usd.format(before - after)} saved per year <span className="t-small">({Math.round(((before - after) / before) * 100)}% of {usd.format(before)})</span></p>
    </figure>
  );
}
