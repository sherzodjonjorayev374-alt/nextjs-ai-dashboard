export type Point = { month: string; revenue: number; users: number; churn: number };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Deterministic demo data (replace with your API).
export const series: Point[] = MONTHS.map((month, i) => ({
  month,
  revenue: Math.round(12000 + i * 1800 + Math.sin(i) * 2500),
  users: Math.round(800 + i * 140 + Math.cos(i) * 90),
  churn: +(4.5 - i * 0.15 + Math.sin(i * 1.7) * 0.4).toFixed(2),
}));

export function insights(data: Point[]): string[] {
  const first = data[0], last = data[data.length - 1];
  const growth = ((last.revenue - first.revenue) / first.revenue) * 100;
  const best = data.reduce((a, b) => (b.revenue > a.revenue ? b : a));
  const churnTrend = last.churn < first.churn ? "decreasing" : "increasing";
  return [
    `Revenue grew ${growth.toFixed(1)}% from ${first.month} to ${last.month}.`,
    `Best month: ${best.month} with $${best.revenue.toLocaleString()}.`,
    `Churn is ${churnTrend} (${first.churn}% → ${last.churn}%).`,
    `Revenue per user in ${last.month}: $${(last.revenue / last.users).toFixed(2)}.`,
  ];
}
