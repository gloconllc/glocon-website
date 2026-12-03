"use client";

import { useRef } from "react";

type Row = Record<string, string | number>;

// Wraps a chart and adds PNG and CSV export buttons.
export default function ExportBar({ name, rows, children }: { name: string; rows: Row[]; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function download(url: string, file: string) {
    const a = document.createElement("a");
    a.href = url;
    a.download = file;
    a.click();
  }

  function csv() {
    const cols = Object.keys(rows[0] ?? {});
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const text = [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n");
    download(URL.createObjectURL(new Blob([text], { type: "text/csv" })), `${name}.csv`);
  }

  function png() {
    const svg = ref.current?.querySelector("svg");
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const cs = getComputedStyle(document.documentElement);
    const vars = ["--paper", "--surface", "--ink", "--ink-muted", "--graphite", "--mist", "--line", "--line-strong", "--signal", "--cobalt", "--ember"];
    let markup = new XMLSerializer().serializeToString(clone);
    for (const v of vars) markup = markup.split(`var(${v})`).join(cs.getPropertyValue(v).trim());
    markup = markup.replace(/var\(--font-[a-z]+\)/g, "Instrument Sans, Arial, sans-serif");
    if (!markup.includes("xmlns=")) markup = markup.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
    const vb = svg.viewBox.baseVal;
    const scale = 3;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = vb.width * scale;
      c.height = vb.height * scale;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      download(c.toDataURL("image/png"), `${name}.png`);
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  }

  return (
    <div>
      <div ref={ref}>{children}</div>
      <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
        <button type="button" className="chip" style={{ cursor: "pointer", font: "600 14px var(--font-text)" }} onClick={png}>Download PNG</button>
        <button type="button" className="chip" style={{ cursor: "pointer", font: "600 14px var(--font-text)" }} onClick={csv}>Download CSV</button>
      </div>
    </div>
  );
}
