// How an agent makes a decision: a real sequence, so the steps are numbered.
const steps = [
  { title: "Take in the request", body: "An email, form, file, or scheduled run starts the work." },
  { title: "Check the data", body: "Fields are validated, duplicates caught, and missing values flagged before anything is scored." },
  { title: "Score every option", body: "Proven methods rank the choices: weighted scoring, forecasting, optimization, and similarity matching." },
  { title: "Measure confidence", body: "Each recommendation carries a confidence level and the reasons behind it." },
];

export default function AgentFlow() {
  return (
    <div className="agent-flow">
      <ol className="agent-steps">
        {steps.map((s, i) => (
          <li key={s.title} className="agent-step a-text" style={{ ["--i" as string]: i } as React.CSSProperties}>
            <span className="agent-num" aria-hidden="true">{i + 1}</span>
            <h4 className="t-title">{s.title}</h4>
            <p className="t-small">{s.body}</p>
          </li>
        ))}
      </ol>
      <div className="agent-fork">
        <div className="agent-out agent-auto a-text" style={{ ["--i" as string]: 4 } as React.CSSProperties}>
          <p className="t-label">High confidence</p>
          <h4 className="t-title">Act automatically</h4>
          <p className="t-small">The agent completes the task, files it, and reports what it did.</p>
        </div>
        <div className="agent-out agent-person a-text" style={{ ["--i" as string]: 5 } as React.CSSProperties}>
          <p className="t-label">Low confidence or high stakes</p>
          <h4 className="t-title">Send to a person</h4>
          <p className="t-small">A reviewer sees the options, the scores, and the reasons, then decides.</p>
        </div>
      </div>
      <p className="t-small agent-loop a-text" style={{ ["--i" as string]: 6 } as React.CSSProperties}>
        Every outcome is logged, so accuracy is measured and the scoring improves over time.
      </p>
    </div>
  );
}
