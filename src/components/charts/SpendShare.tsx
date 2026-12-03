"use client";

import { scaleLinear } from "d3";
import { spendShare } from "@/lib/sampleData";

export default function SpendShare() {
  const W = 640, rowH = 44, m = { top: 8, right: 56, bottom: 8, left: 210 };
  const H = m.top + spendShare.length * rowH + m.bottom;
  const x = scaleLinear().domain([0, 40]).range([m.left, W - m.right]);
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="ss-t ss-d">
        <title id="ss-t">Where each visitor dollar goes, sample data</title>
        <desc id="ss-d">{spendShare.map((d) => `${d.category}: ${d.share} cents of every dollar`).join(". ")}. Sample data.</desc>
        {spendShare.map((d, i) => {
          const cy = m.top + i * rowH;
          return (
            <g key={d.category}>
              <text x={m.left - 12} y={cy + rowH / 2} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: "500 14px var(--font-text)" }}>{d.category}</text>
              <rect x={m.left} y={cy + 10} width={x(d.share) - m.left} height={rowH - 20} rx={2} fill={i === 0 ? "var(--cobalt)" : "var(--ember)"} fillOpacity={i === 0 ? 1 : 0.85 - i * 0.12} className="a-grow-x" style={{ ["--i" as string]: i } as React.CSSProperties} />
              <text x={x(d.share) + 8} y={cy + rowH / 2} dy="0.32em" fill="var(--ink)" className="a-text" style={{ ["--i" as string]: i, font: "600 12px var(--font-mono)" } as React.CSSProperties}>{d.share}¢</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
