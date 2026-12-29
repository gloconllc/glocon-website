"use client";

import { useId, useState } from "react";
import { scaleBand, scaleLinear } from "d3";
import { decisionConfidence } from "@/lib/sampleData";

const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export default function DecisionThreshold() {
  const id = useId();
  const [cut, setCut] = useState(80);
  const total = decisionConfidence.reduce((s, d) => s + d.count, 0);
  const auto = decisionConfidence.filter((d) => d.from >= cut);
  const autoN = auto.reduce((s, d) => s + d.count, 0);
  // If scores are calibrated, a decision at 87.5% confidence is wrong 12.5% of the time.
  const expErr = auto.reduce((s, d) => s + d.count * (1 - (d.from + 2.5) / 100), 0);
  const W = 640, H = 300, m = { top: 28, right: 16, bottom: 44, left: 44 };
  const x = scaleBand<number>().domain(decisionConfidence.map((d) => d.from)).range([m.left, W - m.right]).padding(0.18);
  const y = scaleLinear().domain([0, 80]).range([H - m.bottom, m.top]);
  const cx = x(cut)! - (x.step() * x.padding()) / 2;
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <figure className="chart" style={{ margin: 0 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
          <title id={`${id}-t`}>Agent decisions by confidence level, sample data</title>
          <desc id={`${id}-d`}>With the threshold at {cut} percent, {num.format(autoN)} of {num.format(total)} decisions are handled automatically and {num.format(total - autoN)} go to a person. Sample data.</desc>
          {[0, 20, 40, 60, 80].map((t) => (
            <g key={t}>
              <line x1={m.left} x2={W - m.right} y1={y(t)} y2={y(t)} stroke="var(--line)" />
              <text x={m.left - 8} y={y(t)} dy="0.32em" textAnchor="end" fill="var(--ink-muted)" style={{ font: "500 11px var(--font-mono)" }}>{t}</text>
            </g>
          ))}
          {decisionConfidence.map((d, i) => {
            const isAuto = d.from >= cut;
            return (
              <g key={d.from} className="a-grow-y" style={{ ["--i" as string]: i } as React.CSSProperties}>
                <rect x={x(d.from)} y={y(d.count)} width={x.bandwidth()} height={y(0) - y(d.count)} rx={2}
                  fill={isAuto ? "var(--cobalt)" : "var(--ember)"} style={{ transition: "fill .4s" }} />
              </g>
            );
          })}
          {decisionConfidence.map((d) => (
            <text key={`l${d.from}`} x={x(d.from)! + x.bandwidth() / 2} y={H - m.bottom + 18} textAnchor="middle" fill="var(--ink-muted)" style={{ font: "500 11px var(--font-mono)" }}>{d.from}</text>
          ))}
          <text x={(m.left + W - m.right) / 2} y={H - 6} textAnchor="middle" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-text)" }}>Model confidence, percent</text>
          <g className="v-move" style={{ transform: `translateX(${cx}px)` }}>
            <line x1={0} x2={0} y1={m.top - 14} y2={H - m.bottom} stroke="var(--ink)" strokeWidth={2} strokeDasharray="4 4" />
            <text x={6} y={m.top - 10} fill="var(--ink)" style={{ font: "600 12px var(--font-text)" }}>Threshold {cut}%</text>
          </g>
          <g style={{ font: "600 12px var(--font-text)" }}>
            <rect x={m.left} y={4} width={12} height={12} rx={2} fill="var(--ember)" /><text x={m.left + 18} y={10} dy="0.32em" fill="var(--ink-muted)">To a person</text>
            <rect x={m.left + 120} y={4} width={12} height={12} rx={2} fill="var(--cobalt)" /><text x={m.left + 138} y={10} dy="0.32em" fill="var(--ink-muted)">Automatic</text>
          </g>
        </svg>
      </figure>
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="field">
          <label htmlFor={`${id}-cut`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
            <span>Confidence needed to act automatically</span><span style={{ fontFamily: "var(--font-mono)" }}>{cut}%</span>
          </label>
          <input id={`${id}-cut`} type="range" min={50} max={95} step={5} value={cut} onChange={(e) => setCut(Number(e.target.value))}
            style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }} />
          <p className="t-small" style={{ marginTop: 8 }}>Raise the bar and more work goes to people, with fewer errors. Lower it and the agent does more on its own.</p>
        </div>
        <div className="kpi-row" aria-live="polite">
          <div className="card"><p className="t-label">Handled automatically</p><p className="t-title" style={{ marginTop: 6 }}>{Math.round((autoN / total) * 100)}%</p></div>
          <div className="card"><p className="t-label">Sent to a person</p><p className="t-title" style={{ marginTop: 6 }}>{num.format(total - autoN)}</p></div>
          <div className="card"><p className="t-label">Expected errors</p><p className="t-title" style={{ marginTop: 6 }}>{autoN ? `${num.format(expErr)} (${((expErr / autoN) * 100).toFixed(1)}%)` : "0"}</p></div>
        </div>
      </div>
      <p className="t-small">Expected errors assume the confidence scores are calibrated, which we test against past outcomes before an agent goes live.</p>
    </div>
  );
}
