import type { Metadata } from "next";
import { PageHero, CtaBand } from "@/components/ui";
import Reveal from "@/components/Reveal";
import ExportBar from "@/components/ExportBar";
import DemandLines from "@/components/charts/DemandLines";
import SegmentDotPlot from "@/components/charts/SegmentDotPlot";
import OccupancyHeatmap from "@/components/charts/OccupancyHeatmap";
import OneMoreNight from "@/components/charts/OneMoreNight";
import PhishingTrend from "@/components/charts/PhishingTrend";
import ControlCoverage from "@/components/charts/ControlCoverage";
import RiskMatrix from "@/components/charts/RiskMatrix";
import AutomationSavings from "@/components/charts/AutomationSavings";
import VendorConsolidation from "@/components/charts/VendorConsolidation";
import SpendShare from "@/components/charts/SpendShare";
import EventImpact from "@/components/charts/EventImpact";
import {
  demandSeries, segments, occupancyGrid, MONTHS, DAYS,
  phishingTrend, controlCoverage, riskShift, automationHours, vendorSpend, spendShare,
} from "@/lib/sampleData";

export const metadata: Metadata = {
  title: "Data lab: interactive D3 charts for cybersecurity, cost savings, and economic impact",
  description:
    "Animated, interactive D3.js examples from GloCon Solutions: tourism demand, cybersecurity posture and risk, automation and vendor cost savings, and event economic impact calculators.",
  alternates: { canonical: "/d3-visualization" },
};

function Plate({ id, title, note, children }: { id?: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <article id={id} className="plate" style={{ display: "grid", gap: 8, scrollMarginTop: 140 }}>
      <h3 className="t-title">{title}</h3>
      <p className="t-small" style={{ marginBottom: 16 }}>{note}</p>
      <Reveal>{children}</Reveal>
    </article>
  );
}

function SectionTitle({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div id={id} style={{ display: "grid", gap: 8, maxWidth: 760, scrollMarginTop: 140 }}>
      <h2 className="t-display">{title}</h2>
      <p className="muted lead">{lead}</p>
    </div>
  );
}

const sections = [
  { id: "demand", label: "Demand and visitors" },
  { id: "cyber", label: "Cybersecurity" },
  { id: "savings", label: "Cost savings" },
  { id: "impact", label: "Economic impact" },
];

export default function DataLab() {
  return (
    <>
      <PageHero
        eyebrow="Data lab"
        title="Charts that answer one question at a time"
        lead="Every chart here is built with D3 and the standards we use for clients: a question as the title, a clear source, accessible summaries, and a layout that works on a phone. All figures are illustrative sample data."
      />
      <section className="band" style={{ paddingTop: 24 }}>
        <div className="wrap" style={{ display: "grid", gap: 64 }}>
          <nav className="lab-nav" aria-label="Data lab sections">
            {sections.map((s) => <a key={s.id} href={`#${s.id}`} className="chip">{s.label}</a>)}
          </nav>

          <div className="lab-section">
            <SectionTitle id="demand" title="Demand and visitors" lead="Seasonality, length of stay, and when demand peaks: the questions every destination and hotel team asks first." />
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
          </div>

          <div className="lab-section">
            <SectionTitle id="cyber" title="Cybersecurity" lead="Security is easier to fund when leadership can see it. These views show behavior change, control coverage, and how risk moves when controls go in." />
            <Plate title="Is security training changing behavior?" note="Sample data, share of staff who clicked a simulated phishing email each month. Hover for detail.">
              <ExportBar name="glocon-phishing-trend-sample" rows={phishingTrend.map((d) => ({ month: d.month, click_rate_pct: d.clickRate }))}><PhishingTrend /></ExportBar>
            </Plate>
            <div className="grid-2" style={{ alignItems: "start" }}>
              <Plate title="Which controls are in place now?" note="Sample data, coverage of six core controls before and after a security program.">
                <ExportBar name="glocon-control-coverage-sample" rows={controlCoverage.map((d) => ({ control: d.control, before_pct: d.before, after_pct: d.after }))}><ControlCoverage /></ExportBar>
              </Plate>
              <Plate title="How much did each risk shrink?" note="Sample data, likelihood and impact on a 1 to 5 scale. Hover a risk.">
                <ExportBar name="glocon-risk-matrix-sample" rows={riskShift.map((d) => ({ risk: d.risk, likelihood_before: d.from[0], impact_before: d.from[1], likelihood_after: d.to[0], impact_after: d.to[1] }))}><RiskMatrix /></ExportBar>
              </Plate>
            </div>
          </div>

          <div className="lab-section">
            <SectionTitle id="savings" title="Cost savings" lead="Automation returns hours to your team, and a clear vendor review stops paying for overlap. Move the slider to price the time saved." />
            <Plate title="How many hours does automation give back?" note="Sample data, staff hours saved per month by workflow. Set your own loaded hourly cost.">
              <ExportBar name="glocon-automation-hours-sample" rows={automationHours.map((d) => ({ workflow: d.workflow, hours_saved_per_month: d.hours }))}><AutomationSavings /></ExportBar>
            </Plate>
            <Plate title="What does vendor consolidation save?" note="Sample data, annual spend by category before and after a vendor review.">
              <ExportBar name="glocon-vendor-consolidation-sample" rows={vendorSpend.map((d) => ({ category: d.category, before_usd: d.before, after_usd: d.after, savings_usd: d.before - d.after }))}><VendorConsolidation /></ExportBar>
            </Plate>
          </div>

          <div className="lab-section">
            <SectionTitle id="impact" title="Economic impact" lead="Visitor spending moves through hotels, restaurants, shops, and paychecks. These tools show the first estimate a city, venue, or event team needs." />
            <Plate id="event-impact" title="What is an event worth to the local economy?" note="Move the sliders to estimate direct spend, ripple effects, local taxes, and jobs supported.">
              <EventImpact />
            </Plate>
            <div className="grid-2" style={{ alignItems: "start" }}>
              <Plate title="Where does each visitor dollar go?" note="Sample data, share of visitor spending by category.">
                <ExportBar name="glocon-visitor-spend-share-sample" rows={spendShare.map((d) => ({ category: d.category, share_pct: d.share }))}><SpendShare /></ExportBar>
              </Plate>
              <Plate id="one-more-night" title="What is one more night worth?" note="Move the sliders to estimate the direct visitor spend when guests stay one more night.">
                <OneMoreNight />
              </Plate>
            </div>
          </div>
        </div>
      </section>
      <CtaBand title="Want this for your own data?" lead="We build dashboards and tools like these on the data you already have, sized to the question you need answered." />
    </>
  );
}
