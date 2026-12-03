"use client";

import { useState } from "react";
import { scaleLinear, interpolateRgb } from "d3";
import { riskShift } from "@/lib/sampleData";

export default function RiskMatrix() {
  const [hover, setHover] = useState<string | null>(null);
  const W = 640, H = 460, m = { top: 16, right: 16, bottom: 56, left: 64 };
  const x = scaleLinear().domain([0.5, 5.5]).range([m.left, W - m.right]);
  const y = scaleLinear().domain([0.5, 5.5]).range([H - m.bottom, m.top]);
  const cw = x(1.5) - x(0.5), ch = y(0.5) - y(1.5);
  const heat = (l: number, i: number) => interpolateRgb("#eef7d6", "#f6c7b3")((l * i - 1) / 24);
  const mono = { font: "500 12px var(--font-mono)" };
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="rm-t rm-d">
        <title id="rm-t">Cyber risk matrix, inherent risk to residual risk, sample data</title>
        <desc id="rm-d">{riskShift.map((r) => `${r.risk} moves from likelihood ${r.from[0]} and impact ${r.from[1]} to likelihood ${r.to[0]} and impact ${r.to[1]}`).join(". ")}. Sample data.</desc>
        <defs><marker id="rm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--ink)" /></marker></defs>
        {[1, 2, 3, 4, 5].flatMap((l) => [1, 2, 3, 4, 5].map((im) => (
          <rect key={`${l}-${im}`} x={x(l) - cw / 2 + 1} y={y(im) - ch / 2 + 1} width={cw - 2} height={ch - 2} rx={2} fill={heat(l, im)} className="a-fade" style={{ ["--i" as string]: l + im } as React.CSSProperties} />
        )))}
        {[1, 2, 3, 4, 5].map((t) => <g key={t}><text x={x(t)} y={H - m.bottom + 20} textAnchor="middle" fill="var(--ink-muted)" style={mono}>{t}</text><text x={m.left - 12} y={y(t)} dy="0.32em" textAnchor="end" fill="var(--ink-muted)" style={mono}>{t}</text></g>)}
        <text x={(m.left + W - m.right) / 2} y={H - 10} textAnchor="middle" fill="var(--ink)" style={{ font: "600 13px var(--font-text)" }}>Likelihood</text>
        <text transform={`translate(18 ${(m.top + H - m.bottom) / 2}) rotate(-90)`} textAnchor="middle" fill="var(--ink)" style={{ font: "600 13px var(--font-text)" }}>Impact</text>
        {riskShift.map((r, i) => {
          const off = (i % 3 - 1) * 12;
          const fx = x(r.from[0]) + off, fy = y(r.from[1]) + off, tx = x(r.to[0]) + off, ty = y(r.to[1]) + off;
          const on = hover === null || hover === r.risk;
          return (
            <g key={r.risk} opacity={on ? 1 : 0.25} onPointerEnter={() => setHover(r.risk)} onPointerLeave={() => setHover(null)} style={{ cursor: "default" }}>
              <circle cx={fx} cy={fy} r={7} fill="var(--surface)" stroke="var(--ember)" strokeWidth={2.5} className="a-pop" style={{ ["--i" as string]: i } as React.CSSProperties} />
              <path d={`M${fx} ${fy} L${tx} ${ty}`} stroke="var(--ink)" strokeWidth={1.5} fill="none" markerEnd="url(#rm-arrow)" pathLength={1} className="a-line" style={{ ["--i" as string]: i + 6 } as React.CSSProperties} />
              <circle cx={tx} cy={ty} r={7} fill="var(--cobalt)" className="a-pop" style={{ ["--i" as string]: i + 14 } as React.CSSProperties} />
              {hover === r.risk && <text x={fx} y={fy - 14} textAnchor="middle" fill="var(--ink)" style={{ font: "600 13px var(--font-text)" }}>{r.risk}</text>}
            </g>
          );
        })}
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
        {riskShift.map((r) => (
          <button key={r.risk} type="button" className="chip" onMouseEnter={() => setHover(r.risk)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(r.risk)} onBlur={() => setHover(null)} aria-pressed={hover === r.risk}>{r.risk}</button>
        ))}
      </div>
      <p className="t-small" style={{ marginTop: 8 }}>Hollow orange: risk before controls. Solid blue: risk after controls.</p>
    </figure>
  );
}
