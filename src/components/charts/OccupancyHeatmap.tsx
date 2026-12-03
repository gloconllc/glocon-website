"use client";

import { useState } from "react";
import { scaleBand, scaleLinear, interpolateRgb, extent } from "d3";
import { occupancyGrid, MONTHS, DAYS, type HeatCell } from "@/lib/sampleData";

export default function OccupancyHeatmap() {
  const [hover, setHover] = useState<HeatCell | null>(null);
  const W = 640;
  const m = { top: 8, right: 8, bottom: 64, left: 44 };
  const cell = 44;
  const H = m.top + DAYS.length * cell + m.bottom;
  const x = scaleBand<number>().domain(MONTHS.map((_, i) => i)).range([m.left, W - m.right]).padding(0.08);
  const y = scaleBand<number>().domain(DAYS.map((_, i) => i)).range([m.top, m.top + DAYS.length * cell]).padding(0.08);
  const [lo, hi] = extent(occupancyGrid, (d) => d.value) as [number, number];
  const t = scaleLinear().domain([lo, hi]).range([0, 1]);
  const color = (v: number) => interpolateRgb("#e6eafb", "#2440eb")(t(v));
  const peak = occupancyGrid.reduce((a, b) => (b.value > a.value ? b : a));
  const legendW = 200;

  return (
    <figure className="chart" style={{ margin: 0, position: "relative" }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="heat-title heat-desc">
        <title id="heat-title">Occupancy by day of week and month, sample data</title>
        <desc id="heat-desc">
          Occupancy ranges from {lo} to {hi} percent. The highest cell is {DAYS[peak.day]} in {MONTHS[peak.month]} at {peak.value} percent. Weekends and
          summer months run highest. Sample data for illustration.
        </desc>
        <defs>
          <linearGradient id="heat-legend" x1="0" x2="1">
            <stop offset="0" stopColor="#e6eafb" />
            <stop offset="1" stopColor="#2440eb" />
          </linearGradient>
        </defs>
        {DAYS.map((d, i) => (
          <text key={d} x={m.left - 8} y={(y(i) ?? 0) + y.bandwidth() / 2} dy="0.32em" textAnchor="end" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-mono)" }}>
            {d}
          </text>
        ))}
        {MONTHS.map((mo, i) => (
          <text key={mo} x={(x(i) ?? 0) + x.bandwidth() / 2} y={m.top + DAYS.length * cell + 18} textAnchor="middle" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-mono)" }}>
            {mo}
          </text>
        ))}
        {occupancyGrid.map((c) => {
          const isPeak = c === peak;
          return (
            <rect
              key={`${c.day}-${c.month}`}
              x={x(c.month)}
              y={y(c.day)}
              width={x.bandwidth()}
              height={y.bandwidth()}
              rx={2}
              className="a-fade"
              style={{ ["--i" as string]: c.month + c.day } as React.CSSProperties}
              fill={color(c.value)}
              stroke={isPeak || hover === c ? "var(--ink)" : "none"}
              strokeWidth={2}
              onPointerEnter={() => setHover(c)}
              onPointerLeave={() => setHover(null)}
            />
          );
        })}
        <g transform={`translate(${W - m.right - legendW}, ${H - 22})`}>
          <rect width={legendW} height={8} rx={2} fill="url(#heat-legend)" />
          <text x={0} y={-6} fill="var(--ink-muted)" style={{ font: "500 12px var(--font-mono)" }}>{lo}%</text>
          <text x={legendW} y={-6} textAnchor="end" fill="var(--ink-muted)" style={{ font: "500 12px var(--font-mono)" }}>{hi}%</text>
        </g>
        <text x={m.left} y={H - 14} fill="var(--ink)" style={{ font: "600 13px var(--font-text)" }}>
          Peak: {DAYS[peak.day]}, {MONTHS[peak.month]}, {peak.value}%
        </text>
      </svg>
      {hover && (
        <div
          className="chart-tip"
          style={{
            left: `${(((x(hover.month) ?? 0) + x.bandwidth() / 2) / W) * 100}%`,
            top: `${((y(hover.day) ?? 0) / H) * 100}%`,
          }}
        >
          {DAYS[hover.day]} · {MONTHS[hover.month]} · {hover.value}%
        </div>
      )}
    </figure>
  );
}
