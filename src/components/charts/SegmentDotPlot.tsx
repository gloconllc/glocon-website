"use client";

import { scaleLinear, max } from "d3";
import { segments } from "@/lib/sampleData";

export default function SegmentDotPlot() {
  const W = 640;
  const rowH = 52;
  const m = { top: 16, right: 56, bottom: 40, left: 16 };
  const labelW = 0;
  const H = m.top + segments.length * rowH + m.bottom;
  const top = max(segments, (d) => d.nights) ?? 0;
  const x = scaleLinear().domain([0, 5]).range([m.left + labelW, W - m.right]);
  const ticks = [0, 1, 2, 3, 4, 5];

  return (
    <figure className="chart" style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="seg-title seg-desc">
        <title id="seg-title">Average nights by visitor segment, sample data</title>
        <desc id="seg-desc">
          {segments.map((s) => `${s.label}: ${s.nights} nights`).join(". ")}. International visitors stay longest. Sample data for illustration.
        </desc>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={m.top} y2={H - m.bottom} stroke="var(--line)" />
            <text x={x(t)} y={H - m.bottom + 22} textAnchor="middle" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-mono)" }}>
              {t}
            </text>
          </g>
        ))}
        <text x={W - m.right} y={H - 4} textAnchor="end" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-mono)" }}>
          Average nights
        </text>
        {segments.map((s, i) => {
          const cy = m.top + i * rowH + rowH / 2 + 8;
          const isTop = s.nights === top;
          return (
            <g key={s.label}>
              <text x={x(0)} y={cy - 16} fill="var(--ink)" style={{ font: `${isTop ? 600 : 400} 14px var(--font-text)` }}>
                {s.label}
              </text>
              <line x1={x(0)} x2={x(s.nights)} y1={cy} y2={cy} stroke="var(--line-strong)" strokeWidth={1} className="a-grow-x" style={{ ["--i" as string]: i } as React.CSSProperties} />
              <circle cx={x(s.nights)} cy={cy} r={isTop ? 8 : 6} fill="var(--cobalt)" className="a-pop" style={{ ["--i" as string]: i + 4 } as React.CSSProperties} />
              <text className="a-text" x={x(s.nights) + 14} y={cy} dy="0.32em" fill="var(--ink)" style={{ ["--i" as string]: i + 4, font: `${isTop ? 600 : 500} 13px var(--font-mono)` } as React.CSSProperties}>
                {s.nights.toFixed(1)}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
