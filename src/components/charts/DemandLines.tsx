"use client";

import { useState } from "react";
import { scaleLinear, line, curveMonotoneX } from "d3";
import { demandSeries } from "@/lib/sampleData";

type Props = { variant?: "light" | "dark"; compact?: boolean };

export default function DemandLines({ variant = "light", compact = false }: Props) {
  const [hover, setHover] = useState<number | null>(null);
  const dark = variant === "dark";
  const W = 640;
  const H = compact ? 300 : 360;
  const m = { top: 24, right: compact ? 24 : 96, bottom: 44, left: 44 };
  const x = scaleLinear().domain([0, 23]).range([m.left, W - m.right]);
  const y = scaleLinear().domain([30, 90]).range([H - m.bottom, m.top]);
  const mk = (key: "leisure" | "group") =>
    line<(typeof demandSeries)[number]>()
      .x((d) => x(d.i))
      .y((d) => y(d[key]))
      .curve(curveMonotoneX)(demandSeries) ?? "";

  const primary = dark ? "var(--signal)" : "var(--cobalt)";
  const secondary = "var(--ember)";
  const grid = dark ? "var(--graphite)" : "var(--line)";
  const tick = dark ? "var(--mist)" : "var(--ink-muted)";
  const last = demandSeries[23];
  let ly = y(last.leisure), gy = y(last.group);
  if (Math.abs(ly - gy) < 18) { const mid = (ly + gy) / 2; const up = ly < gy; ly = mid + (up ? -9 : 9); gy = mid + (up ? 9 : -9); }
  const yTicks = [30, 45, 60, 75, 90];
  const xTicks = [0, 3, 6, 9, 12, 15, 18, 21];

  function onMove(e: React.PointerEvent<SVGRectElement>) {
    const r = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
    const vx = ((e.clientX - r.left) / r.width) * W;
    const i = Math.round(x.invert(vx));
    setHover(Math.max(0, Math.min(23, i)));
  }

  const h = hover !== null ? demandSeries[hover] : null;

  return (
    <figure className="chart" style={{ margin: 0, position: "relative" }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="demand-title demand-desc">
        <title id="demand-title">Leisure and group demand, 24 months, sample data</title>
        <desc id="demand-desc">
          Two lines over 24 months. Leisure demand peaks each summer near {Math.max(...demandSeries.map((d) => d.leisure))} percent. Group demand peaks
          in spring and fall. Sample data for illustration.
        </desc>
        {yTicks.map((t) => (
          <g key={t}>
            <line x1={m.left} x2={W - m.right} y1={y(t)} y2={y(t)} stroke={grid} strokeWidth={1} />
            <text x={m.left - 10} y={y(t)} dy="0.32em" textAnchor="end" fill={tick} style={{ font: "500 12px var(--font-mono)" }}>
              {t}%
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={t} x={x(t)} y={H - m.bottom + 22} textAnchor="middle" fill={tick} style={{ font: "500 12px var(--font-mono)" }}>
            {demandSeries[t].month}
          </text>
        ))}
        <line x1={x(11.5)} x2={x(11.5)} y1={m.top} y2={H - m.bottom} stroke={grid} strokeDasharray="4 4" />
        <text x={x(5.5)} y={H - 6} textAnchor="middle" fill={tick} style={{ font: "500 12px var(--font-mono)" }}>Year 1</text>
        <text x={x(17.5)} y={H - 6} textAnchor="middle" fill={tick} style={{ font: "500 12px var(--font-mono)" }}>Year 2</text>

        <path d={mk("group")} fill="none" stroke={secondary} strokeWidth={2.5} pathLength={1} className="a-line" style={{ ["--i" as string]: 1 } as React.CSSProperties} />
        <path d={mk("leisure")} fill="none" stroke={primary} strokeWidth={3} pathLength={1} className="a-line" />

        {!compact && (
          <>
            <text className="a-text" x={x(23) + 10} y={ly} dy="0.32em" fill={dark ? "var(--paper)" : "var(--ink)"} style={{ ["--i" as string]: 8, font: "600 14px var(--font-text)" } as React.CSSProperties}>
              Leisure
            </text>
            <text className="a-text" x={x(23) + 10} y={gy} dy="0.32em" fill={dark ? "var(--paper)" : "var(--ink)"} style={{ ["--i" as string]: 9, font: "600 14px var(--font-text)" } as React.CSSProperties}>
              Group
            </text>
          </>
        )}

        {h && (
          <g>
            <line x1={x(h.i)} x2={x(h.i)} y1={m.top} y2={H - m.bottom} stroke={tick} strokeWidth={1} />
            <circle cx={x(h.i)} cy={y(h.leisure)} r={5} fill={primary} stroke={dark ? "var(--ink)" : "var(--surface)"} strokeWidth={2} />
            <circle cx={x(h.i)} cy={y(h.group)} r={5} fill={secondary} stroke={dark ? "var(--ink)" : "var(--surface)"} strokeWidth={2} />
          </g>
        )}
        <rect
          x={m.left}
          y={m.top}
          width={W - m.left - m.right}
          height={H - m.top - m.bottom}
          fill="transparent"
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        />
      </svg>
      {compact && (
        <div style={{ display: "flex", gap: 16, marginTop: 8 }} className="t-label" aria-hidden="true">
          <span><span style={{ display: "inline-block", width: 12, height: 3, background: primary, verticalAlign: "middle", marginRight: 6 }} />Leisure</span>
          <span><span style={{ display: "inline-block", width: 12, height: 3, background: secondary, verticalAlign: "middle", marginRight: 6 }} />Group</span>
        </div>
      )}
      {h && (
        <div
          className="chart-tip"
          style={{ left: `${(x(h.i) / W) * 100}%`, top: `${(y(Math.max(h.leisure, h.group)) / H) * 100}%` }}
        >
          {h.month} Y{h.year} · Leisure {h.leisure}% · Group {h.group}%
        </div>
      )}
    </figure>
  );
}
