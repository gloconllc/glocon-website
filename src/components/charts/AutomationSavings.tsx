"use client";

import { useId, useState } from "react";
import { scaleLinear } from "d3";
import { automationHours } from "@/lib/sampleData";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function AutomationSavings() {
  const id = useId();
  const [rate, setRate] = useState(55);
  const total = automationHours.reduce((s, d) => s + d.hours, 0);
  const W = 640, rowH = 40, m = { top: 8, right: 64, bottom: 28, left: 200 };
  const rows = [...automationHours, { workflow: "Total per month", hours: total }];
  const H = m.top + rows.length * rowH + m.bottom;
  const x = scaleLinear().domain([0, total]).range([m.left, W - m.right]);
  let run = 0;
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <figure className="chart" style={{ margin: 0 }}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t ${id}-d`}>
          <title id={`${id}-t`}>Staff hours saved per month by automated workflow, sample data</title>
          <desc id={`${id}-d`}>{automationHours.map((d) => `${d.workflow}: ${d.hours} hours`).join(". ")}. Total {total} hours per month. Sample data.</desc>
          {rows.map((d, i) => {
            const isTotal = i === rows.length - 1;
            const start = isTotal ? 0 : run;
            if (!isTotal) run += d.hours;
            const cy = m.top + i * rowH;
            return (
              <g key={d.workflow}>
                <text x={m.left - 12} y={cy + rowH / 2} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: `${isTotal ? 700 : 500} 14px var(--font-text)` }}>{d.workflow}</text>
                <rect x={x(start)} y={cy + 8} width={x(start + d.hours) - x(start)} height={rowH - 16} rx={2} fill={isTotal ? "var(--cobalt)" : "var(--signal)"} stroke={isTotal ? "none" : "var(--ink)"} strokeOpacity={0.15}
                  className="a-grow-x" style={{ ["--i" as string]: i * 2 } as React.CSSProperties} />
                <text x={x(start + d.hours) + 8} y={cy + rowH / 2} dy="0.32em" fill="var(--ink)" className="a-text" style={{ ["--i" as string]: i * 2, font: `${isTotal ? 700 : 500} 12px var(--font-mono)` } as React.CSSProperties}>{d.hours} h</text>
              </g>
            );
          })}
        </svg>
      </figure>
      <div className="grid-2" style={{ alignItems: "end" }}>
        <div className="field">
          <label htmlFor={`${id}-rate`} style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
            <span>Loaded hourly staff cost</span><span style={{ fontFamily: "var(--font-mono)" }}>{usd.format(rate)}</span>
          </label>
          <input id={`${id}-rate`} type="range" min={25} max={200} step={5} value={rate} onChange={(e) => setRate(Number(e.target.value))} style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }} />
        </div>
        <div className="kpi-row" aria-live="polite">
          <div className="card"><p className="t-label">Hours saved per year</p><p className="t-title" style={{ marginTop: 6 }}>{(total * 12).toLocaleString("en-US")}</p></div>
          <div className="card"><p className="t-label">Capacity returned per year</p><p className="t-title" style={{ marginTop: 6 }}>{usd.format(total * 12 * rate)}</p></div>
        </div>
      </div>
    </div>
  );
}
