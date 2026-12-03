import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import DemandLines from "@/components/charts/DemandLines";
import SegmentDotPlot from "@/components/charts/SegmentDotPlot";
import OccupancyHeatmap from "@/components/charts/OccupancyHeatmap";
import OneMoreNight from "@/components/charts/OneMoreNight";
import ExportBar from "@/components/ExportBar";
import { demandSeries, segments, occupancyGrid, MONTHS, DAYS } from "@/lib/sampleData";

export const metadata: Metadata = {
  title: "Data lab: interactive D3 data visualization examples",
  description:
    "Interactive D3.js charts and a one more night calculator showing how GloCon Solutions turns tourism, hospitality, and business data into decisions.",
  alternates: { canonical: "/d3-visualization" },
};

function Plate({ id, title, note, children }: { id?: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <article id={id} className="plate" style={{ display: "grid", gap: 8, scrollMarginTop: 96 }}>
      <h2 className="t-title">{title}</h2>
      <p className="t-small" style={{ marginBottom: 16 }}>{note}</p>
      {children}
    </article>
  );
}

export default function DataLab() {
  return (
    <>
      <PageHero
        eyebrow="Data lab"
        title="Charts that answer one question at a time"
        lead="Every chart here is built with D3 and the standards we use for clients: a question as the title, a clear source, accessible summaries, and a layout that works on a phone. All figures are sample data."
      />
      <section className="band">
        <div className="wrap" style={{ display: "grid", gap: 32 }}>
          <Plate title="How does leisure demand compare with group demand?" note="Sample data, occupancy share by segment, 24 months. Hover to compare.">
            <ExportBar name="glocon-leisure-vs-group-sample" rows={demandSeries.map((d) => ({ month: d.month, year: d.year, leisure_pct: d.leisure, group_pct: d.group }))}><DemandLines /></ExportBar>
          </Plate>
          <div className="grid-2" style={{ alignItems: "start" }}>
            <Plate title="Which visitor segments stay longest?" note="Sample data, average nights per stay.">
              <ExportBar name="glocon-nights-by-segment-sample" rows={segments.map((d) => ({ segment: d.label, average_nights: d.nights }))}><SegmentDotPlot /></ExportBar>
            </Plate>
            <Plate title="When is demand highest?" note="Sample data, occupancy by day of week and month. Hover a cell.">
              <ExportBar name="glocon-occupancy-heatmap-sample" rows={occupancyGrid.map((c) => ({ day: DAYS[c.day], month: MONTHS[c.month], occupancy_pct: c.value }))}><OccupancyHeatmap /></ExportBar>
            </Plate>
          </div>
          <Plate id="one-more-night" title="What is one more night worth?" note="Move the sliders to estimate the direct visitor spend when guests stay one more night.">
            <OneMoreNight />
          </Plate>
        </div>
      </section>
      <CtaBand title="Want this for your own data?" lead="We build dashboards and tools like these on the data you already have, sized to the question you need answered." />
    </>
  );
}
