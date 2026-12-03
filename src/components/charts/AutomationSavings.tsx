"use client";

import { useId, useState } from "react";
import { scaleLinear } from "d3";
import { automationHours } from "@/lib/sampleData";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const k = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(n >= 100000 ? 0 : 1)}K` : usd.format(n));
const MIN_RATE = 25, MAX_RATE = 200;

export default function AutomationSavings() {
  const id = useId();
  const [rate, setRate] = useState(55);
  const [view, setView] = useState<"dollars" | "hours">("dollars");
  const total = automationHours.reduce((s, d) => s + d.hours, 0);
  const rows = [...automationHours, { workflow: "Total per year", hours: total }];
  const W = 640, rowH = 40, m = { top: 8, right: 76, bottom: 8, left: 200 };
  const H = m.top + rows.length * rowH + m.bottom;
  const plotW = W - m.left - m.right;
  // Fixed scale at the highest rate, so bars grow and shrink as the rate moves.
  const maxVal = view === "dollars" ? total * 12 * MAX_RATE : total * 12;
  const x = scaleLinear().domain([0, maxVal]).range([0, plotW]);
  const value = (h: number) => (view === "dollars" ? h * 12 * rate : h * 12);
  let run = 0;
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }} role="group" aria-label="Show values as">
        {(["dollars", "hours"] as const).map((v) => (
          <button key={v} type="button" className="chip" aria-pressed={view === v} onClick={() => setView(v)}
            style={view === v ? { background: "var(--ink)", color: "var(--paper)" } : undefined}>{v === "dollars" ? "Dollars per year" : "Hours per year"}</button>
        ))}
      </div>
      <figure className="chart" style={{ margin: 0 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
          <title id={`${id}-t`}>Capacity returned per year by automated workflow, sample data</title>
          <desc id={`${id}-d`}>{automationHours.map((d) => `${d.workflow}: ${d.hours * 12} hours, ${usd.format(d.hours * 12 * rate)} per year`).join(". ")}. Total {usd.format(total * 12 * rate)} at {usd.format(rate)} per hour. Sample data.</desc>
          {rows.map((d, i) => {
            const isTotal = i === rows.length - 1;
            const start = isTotal ? 0 : run;
            if (!isTotal) run += value(d.hours);
            const v = value(d.hours);
            const cy = m.top + i * rowH;
            const x0 = m.left + x(start);
            const end = x0 + x(v);
            return (
              <g key={d.workflow}>
                <text x={m.left - 12} y={cy + rowH / 2} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: `${isTotal ? 700 : 500} 14px var(--font-text)` }}>{d.workflow}</text>
                <g className="a-grow-x" style={{ ["--i" as string]: i * 2 } as React.CSSProperties}>
                  <rect className="v-bar" x={m.left} y={cy + 8} width={plotW} height={rowH - 16} rx={2}
                    fill={isTotal ? "var(--cobalt)" : "var(--signal)"} stroke={isTotal ? "none" : "var(--ink)"} strokeOpacity={0.15} strokeWidth={0.5}
                    style={{ transform: `translateX(${x(start)}px) scaleX(${Math.max(x(v) / plotW, 0.0001)})` }} />
                </g>
                <g className="a-text" style={{ ["--i" as string]: i * 2 } as React.CSSProperties}>
                  <text className="v-move" x={0} y={cy + rowH / 2} dy="0.32em" fill="var(--ink)"
                    style={{ transform: `translateX(${end + 8}px)`, font: `${isTotal ? 700 : 500} 12px var(--font-mono)` }}>
                    {view === "dollars" ? k(v) : `${v.toLocaleString("en-US")} h`}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </figure>
      <div className="grid-2" style={{ alignItems: "end" }}>
        <div className="field">
          <label htmlFor={`${id}-rate`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
            <span>Loaded hourly staff cost</span><span style={{ fontFamily: "var(--font-mono)" }}>{usd.format(rate)}</span>
          </label>
          <input id={`${id}-rate`} type="range" min={MIN_RATE} max={MAX_RATE} step={5} value={rate} onChange={(e) => setRate(Number(e.target.value))} style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }} />
        </div>
        <div className="kpi-row" aria-live="polite">
          <div className="card"><p className="t-label">Hours saved per year</p><p className="t-title" style={{ marginTop: 6 }}>{(total * 12).toLocaleString("en-US")}</p></div>
          <div className="card"><p className="t-label">Capacity returned per year</p><p className="t-title" style={{ marginTop: 6 }}>{usd.format(total * 12 * rate)}</p></div>
        </div>
      </div>
    </div>
  );
}
