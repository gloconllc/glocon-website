"use client";

import { useId, useState } from "react";
import { scaleLinear } from "d3";
import { optionTrials } from "@/lib/sampleData";

const SIZES = [25, 50, 100, 200, 400, 800, 1600];
const Z = 1.96;

// Wilson score interval for a proportion.
function wilson(p: number, n: number) {
  const d = 1 + (Z * Z) / n;
  const c = (p + (Z * Z) / (2 * n)) / d;
  const h = (Z * Math.sqrt((p * (1 - p)) / n + (Z * Z) / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}
// Standard normal CDF (Abramowitz and Stegun 7.1.26).
function phi(z: number) {
  const t = 1 / (1 + 0.3275911 * (Math.abs(z) / Math.SQRT2));
  const e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-(z * z) / 2);
  return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
}
const beats = (a: number, b: number, n: number) => phi((a - b) / Math.sqrt((a * (1 - a)) / n + (b * (1 - b)) / n));

export default function OptionConfidence() {
  const id = useId();
  const [ix, setIx] = useState(2);
  const n = SIZES[ix];
  const [a, ...rest] = optionTrials;
  const probs = rest.map((o) => ({ option: o.option, p: beats(a.rate, o.rate, n) }));
  const clear = probs.every((d) => d.p >= 0.95);
  const W = 640, rowH = 64, m = { top: 24, right: 24, bottom: 40, left: 96 };
  const H = m.top + optionTrials.length * rowH + m.bottom;
  const plotW = W - m.left - m.right;
  const x = scaleLinear().domain([0.2, 0.9]).range([0, plotW]);
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <figure className="chart" style={{ margin: 0 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
          <title id={`${id}-t`}>Success rate for three options with 95 percent confidence intervals, sample data</title>
          <desc id={`${id}-d`}>With {n} trials per option: {optionTrials.map((o) => { const [lo, hi] = wilson(o.rate, n); return `${o.option} ${Math.round(o.rate * 100)}%, range ${Math.round(lo * 100)} to ${Math.round(hi * 100)}%`; }).join("; ")}. Sample data.</desc>
          {[0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((t) => (
            <g key={t}>
              <line x1={m.left + x(t)} x2={m.left + x(t)} y1={m.top - 8} y2={H - m.bottom} stroke="var(--line)" />
              <text x={m.left + x(t)} y={H - m.bottom + 18} textAnchor="middle" fill="var(--ink-muted)" style={{ font: "500 11px var(--font-mono)" }}>{Math.round(t * 100)}%</text>
            </g>
          ))}
          <text x={m.left + plotW / 2} y={H - 4} textAnchor="middle" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-text)" }}>Success rate, with 95% confidence range</text>
          {optionTrials.map((o, i) => {
            const [lo, hi] = wilson(o.rate, n);
            const cy = m.top + i * rowH + rowH / 2;
            const lead = i === 0;
            return (
              <g key={o.option} className="a-text" style={{ ["--i" as string]: i } as React.CSSProperties}>
                <text x={m.left - 12} y={cy} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: "600 14px var(--font-text)" }}>{o.option}</text>
                <g className="v-move" style={{ transform: `translateX(${m.left + x(lo)}px)` }}>
                  <rect className="v-bar" x={0} y={cy - 7} width={plotW} height={14} rx={7}
                    fill={lead ? "var(--cobalt)" : "var(--line-strong)"} opacity={0.35} style={{ transform: `scaleX(${(x(hi) - x(lo)) / plotW})` }} />
                </g>
                <circle cx={m.left + x(o.rate)} cy={cy} r={8} fill={lead ? "var(--cobalt)" : "var(--ink-muted)"} />
                <text x={m.left + x(o.rate)} y={cy - 16} textAnchor="middle" fill="var(--ink)" style={{ font: "600 12px var(--font-mono)" }}>{Math.round(o.rate * 100)}%</text>
              </g>
            );
          })}
        </svg>
      </figure>
      <div className="grid-2" style={{ alignItems: "start" }}>
        <div className="field">
          <label htmlFor={`${id}-n`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
            <span>Trials per option</span><span style={{ fontFamily: "var(--font-mono)" }}>{n.toLocaleString("en-US")}</span>
          </label>
          <input id={`${id}-n`} type="range" min={0} max={SIZES.length - 1} step={1} value={ix} onChange={(e) => setIx(Number(e.target.value))}
            aria-valuetext={`${n} trials per option`} style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }} />
          <p className="t-small" style={{ marginTop: 8 }}>More evidence narrows each range. The engine recommends a choice only when the ranges separate.</p>
        </div>
        <div style={{ display: "grid", gap: 16 }} aria-live="polite">
          <div className="kpi-row">
            {probs.map((d) => (
              <div key={d.option} className="card"><p className="t-label">Option A beats {d.option.replace("Option ", "")}</p><p className="t-title" style={{ marginTop: 6 }}>{(d.p * 100).toFixed(1)}%</p></div>
            ))}
          </div>
          <div className="card" style={clear ? { borderColor: "var(--cobalt)" } : undefined}>
            <p className="t-label">Recommendation</p>
            <p className="t-title" style={{ marginTop: 6 }}>{clear ? "Choose Option A, at 95% confidence" : "Not enough evidence yet: keep testing or send to a person"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
