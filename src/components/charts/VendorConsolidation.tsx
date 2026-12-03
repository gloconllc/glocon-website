"use client";

import { useId, useState } from "react";
import { scaleLinear } from "d3";
import { vendorSpend } from "@/lib/sampleData";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const k = (n: number) => `$${Math.round(n / 1000)}K`;

export default function VendorConsolidation() {
  const id = useId();
  const [cut, setCut] = useState(30);
  const [on, setOn] = useState<Record<string, boolean>>(Object.fromEntries(vendorSpend.map((d) => [d.category, true])));
  const rows = vendorSpend.map((d) => ({ ...d, after: on[d.category] ? Math.round(d.before * (1 - cut / 100)) : d.before }));
  const before = rows.reduce((s, d) => s + d.before, 0), after = rows.reduce((s, d) => s + d.after, 0);
  const W = 640, rowH = 58, m = { top: 32, right: 110, bottom: 16, left: 180 };
  const H = m.top + rows.length * rowH + m.bottom;
  const plotW = W - m.left - m.right;
  const x = scaleLinear().domain([0, 50000]).range([0, plotW]);
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <figure className="chart" style={{ margin: 0 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
          <title id={`${id}-t`}>Annual technology spend before and after vendor consolidation, sample data</title>
          <desc id={`${id}-d`}>With a {cut} percent reduction on the selected categories, total annual spend falls from {usd.format(before)} to {usd.format(after)}, a saving of {usd.format(before - after)}. Sample data.</desc>
          <g style={{ font: "600 12px var(--font-text)" }}>
            <rect x={m.left} y={6} width={12} height={12} rx={2} fill="var(--line-strong)" /><text x={m.left + 18} y={12} dy="0.32em" fill="var(--ink-muted)">Before</text>
            <rect x={m.left + 80} y={6} width={12} height={12} rx={2} fill="var(--cobalt)" /><text x={m.left + 98} y={12} dy="0.32em" fill="var(--ink-muted)">After</text>
          </g>
          {rows.map((d, i) => {
            const cy = m.top + i * rowH;
            const st = (n: number, extra: React.CSSProperties = {}) => ({ ["--i" as string]: n, ...extra } as React.CSSProperties);
            return (
              <g key={d.category} opacity={on[d.category] ? 1 : 0.45} style={{ transition: "opacity .3s" }}>
                <text x={m.left - 12} y={cy + rowH / 2 - 2} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: "500 14px var(--font-text)" }}>{d.category}</text>
                <g className="a-grow-x" style={st(i)}>
                  <rect x={m.left} y={cy + 8} width={x(d.before)} height={16} rx={2} fill="var(--line-strong)" />
                </g>
                <text x={m.left + x(d.before) + 8} y={cy + 16} dy="0.32em" fill="var(--ink-muted)" className="a-text" style={st(i, { font: "500 12px var(--font-mono)" })}>{k(d.before)}</text>
                <g className="a-grow-x" style={st(i + 5)}>
                  <rect className="v-bar" x={m.left} y={cy + 28} width={plotW} height={16} rx={2} fill="var(--cobalt)" style={{ transform: `scaleX(${x(d.after) / plotW})` }} />
                </g>
                <g className="a-text" style={st(i + 5)}>
                  <text className="v-move" x={0} y={cy + 36} dy="0.32em" fill="var(--ink)"
                    style={{ transform: `translateX(${m.left + x(d.after) + 8}px)`, font: "600 12px var(--font-mono)" }}>
                    {k(d.after)}{d.before > d.after ? ` (saves ${k(d.before - d.after)})` : ""}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </figure>
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div style={{ display: "grid", gap: 16 }}>
          <div className="field">
            <label htmlFor={`${id}-cut`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
              <span>Reduction from consolidation</span><span style={{ fontFamily: "var(--font-mono)" }}>{cut}%</span>
            </label>
            <input id={`${id}-cut`} type="range" min={0} max={60} step={5} value={cut} onChange={(e) => setCut(Number(e.target.value))} style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }} />
          </div>
          <div role="group" aria-label="Categories to consolidate" style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {vendorSpend.map((d) => (
              <button key={d.category} type="button" className="chip" aria-pressed={on[d.category]} onClick={() => setOn({ ...on, [d.category]: !on[d.category] })}
                style={on[d.category] ? { background: "var(--ink)", color: "var(--paper)" } : undefined}>{d.category}</button>
            ))}
          </div>
        </div>
        <div className="kpi-row" aria-live="polite">
          <div className="card"><p className="t-label">Saved per year</p><p className="t-title" style={{ marginTop: 6 }}>{usd.format(before - after)}</p></div>
          <div className="card"><p className="t-label">Share of spend</p><p className="t-title" style={{ marginTop: 6 }}>{before ? Math.round(((before - after) / before) * 100) : 0}%</p></div>
        </div>
      </div>
    </div>
  );
}
