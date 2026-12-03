"use client";

import { useState } from "react";
import Link from "next/link";

const areas = [
  {
    name: "Data",
    qs: [
      "We know where our most important data lives and who owns it.",
      "Our data is clean enough to show our board today.",
      "Access permissions are current, so an AI tool cannot surface what a person should not see.",
    ],
  },
  {
    name: "Policy",
    qs: [
      "We have a written policy for what may and may not be shared with AI tools.",
      "Staff know how confidential information is handled.",
      "We keep a record of AI-assisted work that was reviewed, and by whom.",
    ],
  },
  {
    name: "People",
    qs: [
      "Staff have been trained on the tools we already pay for.",
      "Teams have a simple way to ask for help or report a problem.",
      "Someone is accountable for measuring whether AI tools save time.",
    ],
  },
];

const choices = [
  { label: "Yes", v: 2 },
  { label: "Partly", v: 1 },
  { label: "No", v: 0 },
];

export default function ReadinessCheck() {
  const [a, setA] = useState<Record<string, number>>({});
  const total = areas.reduce((n, ar) => n + ar.qs.length, 0);
  const answered = Object.keys(a).length;
  const done = answered === total;
  const score = (name: string) => {
    const ar = areas.find((x) => x.name === name)!;
    return ar.qs.reduce((n, _, i) => n + (a[`${name}-${i}`] ?? 0), 0) / (ar.qs.length * 2);
  };
  const overall = Object.values(a).reduce((n, v) => n + v, 0) / (total * 2);
  const weakest = [...areas].sort((x, y) => score(x.name) - score(y.name))[0].name;

  return (
    <div style={{ display: "grid", gap: 32 }}>
      {areas.map((ar) => (
        <fieldset key={ar.name} className="plate" style={{ display: "grid", gap: 16 }}>
          <legend className="t-heading" style={{ padding: "0 8px" }}>{ar.name}</legend>
          {ar.qs.map((q, i) => {
            const key = `${ar.name}-${i}`;
            return (
              <div key={key} role="radiogroup" aria-label={q} style={{ display: "grid", gap: 8, paddingTop: 16, borderTop: i ? "1px solid var(--line)" : 0 }}>
                <p>{q}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {choices.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      role="radio"
                      aria-checked={a[key] === c.v}
                      onClick={() => setA({ ...a, [key]: c.v })}
                      className="chip"
                      style={{ cursor: "pointer", font: "600 14px var(--font-text)", background: a[key] === c.v ? "var(--ink)" : "var(--surface)", color: a[key] === c.v ? "var(--paper)" : "var(--ink)" }}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </fieldset>
      ))}

      <div className="dark" style={{ borderRadius: "var(--radius-md)", padding: "clamp(24px, 4vw, 48px)", display: "grid", gap: 24 }} aria-live="polite">
        {!done ? (
          <p className="muted">Answered {answered} of {total}. Your result appears when every question is answered.</p>
        ) : (
          <>
            <p className="t-label">Your readiness</p>
            <p className="t-display">{Math.round(overall * 100)}%</p>
            <div style={{ display: "grid", gap: 12 }}>
              {areas.map((ar) => (
                <div key={ar.name}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>{ar.name}</span><span className="t-label">{Math.round(score(ar.name) * 100)}%</span></div>
                  <div style={{ height: 10, background: "var(--graphite)", borderRadius: 2, marginTop: 6 }}>
                    <div style={{ width: `${score(ar.name) * 100}%`, height: "100%", background: ar.name === weakest ? "var(--ember)" : "var(--signal)", borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="muted">Your biggest opportunity is <strong style={{ color: "var(--paper)" }}>{weakest.toLowerCase()}</strong>. Start there with one workflow, one owner, and one measurable outcome.</p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <Link href="/contact" className="btn btn-primary">Start a conversation</Link>
              <Link href="/insights/ai-readiness-checklist" className="btn btn-secondary">Read the full checklist</Link>
            </div>
            <p className="t-small">Your answers stay in your browser. Nothing is sent or saved.</p>
          </>
        )}
      </div>
    </div>
  );
}
