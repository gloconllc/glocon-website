"use client";

import { useId, useState } from "react";
import { scaleLinear } from "d3";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

type Key = "attendees" | "outside" | "nights" | "daily" | "multiplier" | "tax" | "jobs";
const fields: { key: Key; label: string; min: number; max: number; step: number; fmt: (n: number) => string }[] = [
  { key: "attendees", label: "Event attendees", min: 500, max: 100000, step: 500, fmt: (n) => num.format(n) },
  { key: "outside", label: "Share from outside the area", min: 10, max: 100, step: 5, fmt: (n) => `${n}%` },
  { key: "nights", label: "Average nights per visitor", min: 0, max: 6, step: 0.5, fmt: (n) => n.toFixed(1) },
  { key: "daily", label: "Daily spend per visitor", min: 50, max: 800, step: 10, fmt: (n) => usd.format(n) },
  { key: "multiplier", label: "Regional output multiplier", min: 1, max: 2.5, step: 0.05, fmt: (n) => n.toFixed(2) },
  { key: "tax", label: "Local tax rate on spend", min: 0, max: 20, step: 0.5, fmt: (n) => `${n}%` },
  { key: "jobs", label: "Jobs supported per $1M of output", min: 2, max: 20, step: 0.5, fmt: (n) => n.toFixed(1) },
];

export default function EventImpact() {
  const id = useId();
  const [v, setV] = useState<Record<Key, number>>({ attendees: 12000, outside: 70, nights: 2.5, daily: 280, multiplier: 1.5, tax: 10, jobs: 8 });
  const visitors = v.attendees * (v.outside / 100);
  const days = visitors * Math.max(v.nights, 1);
  const direct = days * v.daily;
  const total = direct * v.multiplier;
  const ripple = total - direct;
  const tax = direct * (v.tax / 100);
  const jobs = (total / 1_000_000) * v.jobs;
  const x = scaleLinear().domain([0, Math.max(total, 1)]).range([0, 100]);
  return (
    <div className="grid-2" style={{ alignItems: "start" }}>
      <form style={{ display: "grid", gap: 20 }} onSubmit={(e) => e.preventDefault()}>
        {fields.map((f) => (
          <div key={f.key} className="field">
            <label htmlFor={`${id}-${f.key}`} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 16, rowGap: 4 }}>
              <span>{f.label}</span><span style={{ fontFamily: "var(--font-mono)" }}>{f.fmt(v[f.key])}</span>
            </label>
            <input id={`${id}-${f.key}`} type="range" min={f.min} max={f.max} step={f.step} value={v[f.key]} onChange={(e) => setV({ ...v, [f.key]: Number(e.target.value) })}
              style={{ padding: 0, minHeight: 32, border: 0, accentColor: "var(--cobalt)", background: "transparent" }} />
          </div>
        ))}
        <p className="t-small">Illustrative defaults. A real study uses sourced spending surveys and a regional input-output model.</p>
      </form>
      <div className="card kpi-card" aria-live="polite" style={{ display: "grid", gap: 20 }}>
        <div>
          <p className="t-label">Total economic output</p>
          <p className="kpi-big" style={{ marginTop: 6 }}>{usd.format(total)}</p>
          <p className="t-small" style={{ marginTop: 6 }}>{num.format(visitors)} visitors from outside the area, {num.format(days)} visitor days</p>
        </div>
        <div>
          <div style={{ display: "flex", height: 18, borderRadius: 2, overflow: "hidden", background: "var(--paper)" }}>
            <div className="bar-fill" style={{ width: `${x(direct)}%`, background: "var(--cobalt)" }} />
            <div className="bar-fill" style={{ width: `${x(ripple)}%`, background: "var(--signal)" }} />
          </div>
          <div style={{ display: "grid", gap: 8, marginTop: 12 }}>
            {[{ l: "Direct visitor spend", n: direct, c: "var(--cobalt)" }, { l: "Indirect and induced (ripple)", n: ripple, c: "var(--signal)" }].map((r) => (
              <div key={r.l} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: 12, rowGap: 4, fontSize: 15 }}>
                <span><span style={{ display: "inline-block", width: 10, height: 10, borderRadius: 2, background: r.c, marginRight: 8 }} />{r.l}</span>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 14 }}>{usd.format(r.n)}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="kpi-row">
          <div><p className="t-label">Local taxes</p><p className="t-title" style={{ marginTop: 4 }}>{usd.format(tax)}</p></div>
          <div><p className="t-label">Jobs supported</p><p className="t-title" style={{ marginTop: 4 }}>{num.format(jobs)}</p></div>
        </div>
      </div>
    </div>
  );
}
