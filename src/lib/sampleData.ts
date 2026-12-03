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
