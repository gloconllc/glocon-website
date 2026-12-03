"use client";

import { useEffect, useState } from "react";
import { scaleLinear } from "d3";
import { demandSeries } from "@/lib/sampleData";

// One orchestrated moment: a field of data points rises from the baseline into two demand lines.
const W = 1600;
const H = 420;
const N = 72;

function sample(key: "leisure" | "group") {
  return Array.from({ length: N }, (_, k) => {
    const t = (k / (N - 1)) * 23;
    const i = Math.floor(t);
    const f = t - i;
    const a = demandSeries[i][key];
    const b = demandSeries[Math.min(23, i + 1)][key];
    return { t, v: a + (b - a) * f };
  });
}

export default function HeroField() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setUp(true));
    return () => cancelAnimationFrame(id);
  }, []);
  const x = scaleLinear().domain([0, 23]).range([24, W - 24]);
  const y = scaleLinear().domain([35, 85]).range([H - 24, 24]);
  const rows = [
    { key: "leisure" as const, cls: "pt-lead", r: 5 },
    { key: "group" as const, cls: "pt-group", r: 3.5 },
  ];

  return (
    <div className="hero-field" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
        {[45, 60, 75].map((v) => (
          <line key={v} x1={0} x2={W} y1={y(v)} y2={y(v)} className="hf-grid" vectorEffect="non-scaling-stroke" />
        ))}
        {rows.map((row) =>
          sample(row.key).map((p, k) => (
            <circle
              key={`${row.key}-${k}`}
              className={`hf-pt ${row.cls}`}
              cx={x(p.t)}
              cy={up ? y(p.v) : H - 8}
              r={row.r}
              style={{ transitionDelay: `${k * 14 + (row.key === "group" ? 180 : 0)}ms` }}
            />
          ))
        )}
      </svg>
    </div>
  );
}
