"use client";

import { useId, useState } from "react";
import { scaleLinear } from "d3";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

type Field = { key: "parties" | "share" | "rate" | "spend"; label: string; min: number; max: number; step: number; unit: string };

const fields: Field[] = [
  { key: "parties", label: "Overnight visitor parties per year", min: 10000, max: 1000000, step: 10000, unit: "" },
  { key: "share", label: "Share that add one more night", min: 1, max: 30, step: 1, unit: "%" },
  { key: "rate", label: "Average nightly room rate", min: 80, max: 600, step: 10, unit: "$" },
  { key: "spend", label: "Daily spend outside lodging, per party", min: 50, max: 800, step: 10, unit: "$" },
];

export default function OneMoreNight() {
  const id = useId();
  const [v, setV] = useState({ parties: 100000, share: 10, rate: 180, spend: 220 });
  const nights = v.parties * (v.share / 100);
  const lodging = nights * v.rate;
  const other = nights * v.spend;
  const total = lodging + other;
  const x = scaleLinear().domain([0, Math.max(total, 1)]).range([0, 100]);

  const show = (f: Field, val: number) => (f.unit === "$" ? usd.format(val) : f.unit === "%" ? `${val}%` : num.format(val));

  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <form className="grid" style={{ display: "grid", gap: 24 }} onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-note`}>
        {fields.map((f) => (
          <div key={f.key} className="field">
            <label htmlFor={`${id}-${f.key}`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
              <span>{f.label}</span>
              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 500 }}>{show(f, v[f.key])}</span>
            </label>
            <input
              id={`${id}-${f.key}`}
              type="range"
              min={f.min}
              max={f.max}
              step={f.step}
              value={v[f.key]}
              onChange={(e) => setV({ ...v, [f.key]: Number(e.target.value) })}
              style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }}
            />
          </div>
        ))}
        <p id={`${id}-note`} className="t-small">
          Illustrative defaults. Replace them with sourced figures for your destination before using the result.
        </p>
      </form>

      <div className="card kpi-card" aria-live="polite">
        <p className="t-label">Added visitor spend per year</p>
        <p className="kpi-big" style={{ marginTop: 8 }}>{usd.format(total)}</p>
        <p className="t-small" style={{ marginTop: 8 }}>{num.format(nights)} additional room nights</p>
        <div style={{ display: "grid", gap: 16, marginTop: 32 }}>
          {[
            { label: "Lodging", value: lodging, color: "var(--cobalt)" },
            { label: "Dining, retail, and attractions", value: other, color: "var(--ember)" },
          ].map((b) => (
            <div key={b.label}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
                <span style={{ fontSize: 15 }}>{b.label}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14 }}>{usd.format(b.value)}</span>
              </div>
              <div style={{ height: 10, background: "var(--paper)", borderRadius: 2, marginTop: 8 }}>
                <div className="bar-fill" style={{ width: `${x(b.value)}%`, height: "100%", background: b.color, borderRadius: 2 }} />
              </div>
            </div>
          ))}
        </div>
        <p className="t-small" style={{ marginTop: 24 }}>
          Direct spend only. Economic multipliers, taxes, and jobs need a sourced model.
        </p>
      </div>
    </div>
  );
}
