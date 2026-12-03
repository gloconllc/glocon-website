"use client";

import { useState } from "react";
import { scaleLinear, line, area, curveMonotoneX } from "d3";
import { phishingTrend } from "@/lib/sampleData";

export default function PhishingTrend() {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = 320, m = { top: 24, right: 40, bottom: 40, left: 44 };
  const x = scaleLinear().domain([0, 11]).range([m.left, W - m.right]);
  const y = scaleLinear().domain([0, 35]).range([H - m.bottom, m.top]);
  const d = line<(typeof phishingTrend)[number]>().x((p) => x(p.i)).y((p) => y(p.clickRate)).curve(curveMonotoneX)(phishingTrend) ?? "";
  const a = area<(typeof phishingTrend)[number]>().x((p) => x(p.i)).y0(y(0)).y1((p) => y(p.clickRate)).curve(curveMonotoneX)(phishingTrend) ?? "";
  const first = phishingTrend[0], last = phishingTrend[11];
  const h = hover !== null ? phishingTrend[hover] : null;
  const mono = { font: "500 12px var(--font-mono)" };
  return (
    <figure className="chart" style={{ margin: 0, position: "relative" }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="ph-t ph-d">
        <title id="ph-t">Phishing simulation click rate over 12 months, sample data</title>
        <desc id="ph-d">The share of staff who clicked a simulated phishing email fell from {first.clickRate} percent in {first.month} to {last.clickRate} percent in {last.month} after monthly training. Sample data.</desc>
        <defs><linearGradient id="ph-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--ember)" stopOpacity=".28" /><stop offset="1" stopColor="var(--ember)" stopOpacity="0" /></linearGradient></defs>
        {[0, 10, 20, 30].map((t) => (
          <g key={t}><line x1={m.left} x2={W - m.right} y1={y(t)} y2={y(t)} stroke="var(--line)" /><text x={m.left - 10} y={y(t)} dy="0.32em" textAnchor="end" fill="var(--ink-muted)" style={mono}>{t}%</text></g>
        ))}
        {phishingTrend.filter((_, i) => i % 2 === 0).map((p) => <text key={p.i} x={x(p.i)} y={H - m.bottom + 22} textAnchor="middle" fill="var(--ink-muted)" style={mono}>{p.month}</text>)}
        <path d={a} fill="url(#ph-g)" className="a-area" />
        <path d={d} fill="none" stroke="var(--ember)" strokeWidth={3} pathLength={1} className="a-line" />
        <circle cx={x(0)} cy={y(first.clickRate)} r={6} fill="var(--ember)" className="a-pop" />
        <circle cx={x(11)} cy={y(last.clickRate)} r={7} fill="var(--cobalt)" className="a-pop" style={{ ["--i" as string]: 10 } as React.CSSProperties} />
        <text x={x(0) + 12} y={y(first.clickRate) - 10} className="a-text" fill="var(--ink)" style={{ font: "600 13px var(--font-text)" }}>{first.clickRate}% clicked before training</text>
        <text x={x(11)} y={y(last.clickRate) - 16} textAnchor="end" className="a-text" style={{ ["--i" as string]: 10, font: "600 13px var(--font-text)" } as React.CSSProperties} fill="var(--ink)">{last.clickRate}% after 12 months</text>
        {h && <g><line x1={x(h.i)} x2={x(h.i)} y1={m.top} y2={H - m.bottom} stroke="var(--ink-muted)" /><circle cx={x(h.i)} cy={y(h.clickRate)} r={5} fill="var(--ember)" stroke="var(--surface)" strokeWidth={2} /></g>}
        <rect x={m.left} y={m.top} width={W - m.left - m.right} height={H - m.top - m.bottom} fill="transparent"
          onPointerMove={(e) => { const r = e.currentTarget.ownerSVGElement!.getBoundingClientRect(); setHover(Math.max(0, Math.min(11, Math.round(x.invert(((e.clientX - r.left) / r.width) * W))))); }}
          onPointerLeave={() => setHover(null)} />
      </svg>
      {h && <div className="chart-tip" style={{ left: `${(x(h.i) / W) * 100}%`, top: `${(y(h.clickRate) / H) * 100}%` }}>{h.month} · {h.clickRate}% clicked</div>}
    </figure>
  );
}
