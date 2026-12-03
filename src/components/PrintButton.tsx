"use client";
export default function PrintButton() {
  return <button type="button" className="btn btn-primary no-print" style={{ cursor: "pointer" }} onClick={() => window.print()}>Download as PDF</button>;
}
