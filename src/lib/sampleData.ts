// Deterministic sample data for the data lab. Illustration only: not drawn from any client or real market.

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const round1 = (n: number) => Math.round(n * 10) / 10;

export type DemandPoint = { i: number; month: string; year: number; leisure: number; group: number };

export const demandSeries: DemandPoint[] = Array.from({ length: 24 }, (_, i) => ({
  i,
  month: MONTHS[i % 12],
  year: i < 12 ? 1 : 2,
  leisure: round1(62 + 12 * Math.sin((2 * Math.PI * (i - 3)) / 12) + 0.25 * i),
  group: round1(54 + 8 * Math.cos((2 * Math.PI * (i - 4)) / 6) + 0.1 * i),
}));

export const segments = [
  { label: "Drive market, under 2 hours", nights: 1.6 },
  { label: "Drive market, 2 to 5 hours", nights: 2.1 },
  { label: "Short-haul flights", nights: 2.8 },
  { label: "Long-haul flights", nights: 3.4 },
  { label: "International", nights: 4.6 },
];

export type HeatCell = { day: number; month: number; value: number };

export const occupancyGrid: HeatCell[] = DAYS.flatMap((_, day) =>
  MONTHS.map((__, month) => {
    const season = 14 * Math.sin((2 * Math.PI * (month - 3)) / 12);
    const weekend = day === 4 ? 9 : day === 5 ? 13 : day === 6 ? 2 : 0;
    const midweekDip = day === 0 ? -3 : 0;
    const value = Math.max(40, Math.min(95, Math.round(60 + season + weekend + midweekDip)));
    return { day, month, value };
  })
);

// ---------- Cybersecurity samples (illustrative, not from any organization) ----------
export const phishingTrend = MONTHS.map((month, i) => ({
  i, month,
  clickRate: round1(5 + 26 * Math.exp(-i / 3.2)),
}));

export const controlCoverage = [
  { control: "Multifactor sign-in", before: 42, after: 98 },
  { control: "Endpoint protection", before: 70, after: 100 },
  { control: "Training completed", before: 48, after: 96 },
  { control: "Patches within 14 days", before: 55, after: 92 },
  { control: "Backups restore-tested", before: 30, after: 90 },
  { control: "Least-privilege access", before: 35, after: 85 },
];

// Likelihood and impact on a 1 to 5 scale, before and after controls.
export const riskShift = [
  { risk: "Phishing", from: [5, 4], to: [2, 3] },
  { risk: "Ransomware", from: [3, 5], to: [2, 3] },
  { risk: "Vendor breach", from: [3, 4], to: [2, 3] },
  { risk: "Lost device", from: [4, 3], to: [3, 1] },
  { risk: "Cloud misconfiguration", from: [3, 3], to: [1, 2] },
  { risk: "AI data leakage", from: [4, 4], to: [2, 2] },
] as { risk: string; from: [number, number]; to: [number, number] }[];

// ---------- Cost savings samples ----------
export const automationHours = [
  { workflow: "Partner report cards", hours: 32 },
  { workflow: "Monthly board deck", hours: 24 },
  { workflow: "Ticket triage", hours: 20 },
  { workflow: "Meeting notes and actions", hours: 18 },
  { workflow: "Invoice preparation", hours: 12 },
  { workflow: "Weekly executive overview", hours: 10 },
];

export const vendorSpend = [
  { category: "Analytics and BI tools", before: 48000, after: 31000 },
  { category: "Collaboration suites", before: 36000, after: 28000 },
  { category: "Security tools", before: 42000, after: 34000 },
  { category: "AI subscriptions", before: 26000, after: 15000 },
  { category: "Data storage", before: 18000, after: 11000 },
];

// ---------- Economic impact samples ----------
export const spendShare = [
  { category: "Lodging", share: 34 },
  { category: "Food and beverage", share: 26 },
  { category: "Retail", share: 15 },
  { category: "Recreation and attractions", share: 14 },
  { category: "Local transportation", share: 11 },
];

// ---------- Agent decision samples ----------
// Model confidence for 436 automated decisions in one month, in 5-point bins.
export const decisionConfidence = [
  { from: 40, count: 6 }, { from: 45, count: 9 }, { from: 50, count: 12 }, { from: 55, count: 16 },
  { from: 60, count: 22 }, { from: 65, count: 30 }, { from: 70, count: 40 }, { from: 75, count: 52 },
  { from: 80, count: 66 }, { from: 85, count: 78 }, { from: 90, count: 64 }, { from: 95, count: 41 },
];

// Three options tested side by side, with the observed success rate for each.
export const optionTrials = [
  { option: "Option A", rate: 0.62 },
  { option: "Option B", rate: 0.56 },
  { option: "Option C", rate: 0.49 },
];
