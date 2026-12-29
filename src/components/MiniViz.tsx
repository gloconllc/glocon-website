// Small code-built graphics, one per practice. Generic shapes, no real data.
export default function MiniViz({ kind }: { kind: string }) {
  const common = { viewBox: "0 0 320 200", className: "mini-viz", role: "img" as const };
  switch (kind) {
    case "business-intelligence":
      return (
        <svg {...common} aria-label="Bar chart graphic">
          {[60, 92, 74, 120, 104, 150].map((h, i) => (
            <rect key={i} x={24 + i * 48} y={176 - h} width={32} height={h} rx={2} className={i === 5 ? "mv-key" : "mv-a"} />
          ))}
          <line x1={16} x2={304} y1={176} y2={176} className="mv-line" />
        </svg>
      );
    case "data-architecture":
      return (
        <svg {...common} aria-label="Data pipeline graphic">
          {[40, 100, 160].map((y) => <circle key={y} cx={40} cy={y} r={10} className="mv-a" />)}
          {[40, 100, 160].map((y) => <path key={y} d={`M50 ${y} C120 ${y} 120 100 170 100`} className="mv-flow" />)}
          <rect x={170} y={76} width={48} height={48} rx={10} className="mv-key" />
          <path d="M218 100 H280" className="mv-flow" />
          <circle cx={290} cy={100} r={12} className="mv-b" />
        </svg>
      );
    case "ai-enablement":
      return (
        <svg {...common} aria-label="Connected nodes graphic">
          {[[60, 50], [60, 150], [160, 100], [260, 40], [260, 160], [160, 30], [160, 170]].map(([a, b], i, arr) =>
            i > 0 ? <line key={`l${i}`} x1={arr[2][0]} y1={arr[2][1]} x2={a} y2={b} className="mv-line" /> : null
          )}
          {[[60, 50], [60, 150], [260, 40], [260, 160], [160, 30], [160, 170]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} className="mv-a" />)}
          <circle cx={160} cy={100} r={22} className="mv-key" />
        </svg>
      );
    case "agents-apps":
      return (
        <svg {...common} aria-label="Agent workflow graphic: inputs flow to an agent, a confidence check, then automatic action or a person">
          {[44, 100, 156].map((y) => <rect key={y} x={16} y={y - 12} width={40} height={24} rx={4} className="mv-a" />)}
          {[44, 100, 156].map((y) => <path key={`f${y}`} d={`M56 ${y} C92 ${y} 92 100 118 100`} className="mv-flow" />)}
          <rect x={118} y={78} width={52} height={44} rx={12} className="mv-key" />
          <path d="M170 100 H196" className="mv-flow" />
          <path d="M214 82 L232 100 L214 118 L196 100 Z" className="mv-b" />
          <path d="M232 100 C256 100 256 52 278 52" className="mv-flow" />
          <path d="M232 100 C256 100 256 148 278 148" className="mv-line" />
          <circle cx={290} cy={52} r={12} className="mv-key" />
          <circle cx={290} cy={148} r={10} className="mv-a" />
          <path d="M60 184 H260" className="mv-line" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={`c${i}`} x={60 + i * 25} y={176 - [4, 7, 10, 14, 18, 20, 14, 8][i]} width={18} height={[4, 7, 10, 14, 18, 20, 14, 8][i]} rx={1} className={i > 4 ? "mv-key" : "mv-a"} />)}
        </svg>
      );
    case "cybersecurity":
      return (
        <svg {...common} aria-label="Layered protection graphic">
          {[80, 60, 40].map((r, i) => <circle key={r} cx={160} cy={100} r={r} className={i === 0 ? "mv-ring" : "mv-ring2"} />)}
          <rect x={140} y={82} width={40} height={36} rx={4} className="mv-key" />
        </svg>
      );
    case "it-strategy":
      return (
        <svg {...common} aria-label="Roadmap timeline graphic">
          <line x1={24} x2={296} y1={100} y2={100} className="mv-line" />
          {[24, 92, 160, 228, 296].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={100} r={i === 4 ? 12 : 8} className={i === 4 ? "mv-key" : "mv-a"} />
              <rect x={x - 22} y={i % 2 ? 120 : 48} width={44} height={28} rx={4} className="mv-b" />
            </g>
          ))}
        </svg>
      );
    default:
      return (
        <svg {...common} aria-label="Visitor flow graphic">
          {Array.from({ length: 40 }, (_, i) => {
            const x = 20 + (i % 10) * 18;
            const y = 40 + Math.floor(i / 10) * 36;
            return <circle key={i} cx={x} cy={y} r={4} className="mv-a" />;
          })}
          <path d="M200 100 C240 60 260 60 300 40" className="mv-flow" />
          <path d="M200 100 C240 120 260 140 300 160" className="mv-flow" />
          <circle cx={300} cy={40} r={10} className="mv-key" />
          <circle cx={300} cy={160} r={8} className="mv-b" />
        </svg>
      );
  }
}
