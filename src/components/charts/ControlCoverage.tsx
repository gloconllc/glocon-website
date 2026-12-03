"use client";

import { scaleLinear } from "d3";
import { controlCoverage } from "@/lib/sampleData";

export default function ControlCoverage() {
  const W = 640, rowH = 48, m = { top: 32, right: 48, bottom: 32, left: 190 };
  const H = m.top + controlCoverage.length * rowH + m.bottom;
  const x = scaleLinear().domain([0, 100]).range([m.left, W - m.right]);
  const mono = { font: "500 12px var(--font-mono)" };
  const avgB = Math.round(controlCoverage.reduce((s, c) => s + c.before, 0) / controlCoverage.length);
  const avgA = Math.round(controlCoverage.reduce((s, c) => s + c.after, 0) / controlCoverage.length);
  return (
    <figure className="chart" style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="cc-t cc-d">
        <title id="cc-t">Security control coverage before and after a program, sample data</title>
        <desc id="cc-d">Average coverage across six controls rose from {avgB} to {avgA} percent. {controlCoverage.map((c) => `${c.control}: ${c.before} to ${c.after} percent`).join(". ")}. Sample data.</desc>
        {[0, 25, 50, 75, 100].map((t) => <g key={t}><line x1={x(t)} x2={x(t)} y1={m.top - 8} y2={H - m.bottom} stroke="var(--line)" /><text x={x(t)} y={H - m.bottom + 20} textAnchor="middle" fill="var(--ink-muted)" style={mono}>{t}%</text></g>)}
        <g style={{ font: "600 12px var(--font-text)" }}>
          <circle cx={m.left} cy={12} r={5} fill="var(--line-strong)" /><text x={m.left + 10} y={12} dy="0.32em" fill="var(--ink-muted)">Before</text>
          <circle cx={m.left + 80} cy={12} r={6} fill="var(--cobalt)" /><text x={m.left + 92} y={12} dy="0.32em" fill="var(--ink-muted)">After</text>
        </g>
        {controlCoverage.map((c, i) => {
          const cy = m.top + i * rowH + rowH / 2;
          const st = (n: number) => ({ ["--i" as string]: n } as React.CSSProperties);
          return (
            <g key={c.control}>
              <text x={m.left - 14} y={cy} dy="0.32em" textAnchor="end" fill="var(--ink)" style={{ font: "500 14px var(--font-text)" }}>{c.control}</text>
              <circle cx={x(c.before)} cy={cy} r={5} fill="var(--line-strong)" className="a-pop" style={st(i)} />
              <line x1={x(c.before)} x2={x(c.after)} y1={cy} y2={cy} stroke="var(--cobalt)" strokeWidth={3} strokeOpacity={0.35} className="a-grow-x" style={{ ["--i" as string]: i + 4, transitionDelay: `${400 + i * 90}ms` } as React.CSSProperties} />
              <circle cx={x(c.after)} cy={cy} r={7} fill="var(--cobalt)" className="a-pop" style={st(i + 8)} />
              <text x={x(c.after) + 12} y={cy} dy="0.32em" fill="var(--ink)" className="a-text" style={{ ["--i" as string]: i + 8, font: "600 12px var(--font-mono)" } as React.CSSProperties}>{c.after}%</text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
