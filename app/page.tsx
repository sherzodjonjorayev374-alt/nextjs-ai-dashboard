import { RevenueChart, UsersChart } from "./Charts";
import { insights, series } from "./data";

function Card({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-emerald-400">{sub}</p>
    </div>
  );
}

export default function Home() {
  const last = series[series.length - 1], prev = series[series.length - 2];
  const pct = (a: number, b: number) => `${(((a - b) / b) * 100).toFixed(1)}% vs last month`;
  return (
    <main className="mx-auto max-w-7xl p-6 md:p-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">📊 AI Dashboard</h1>
          <p className="text-slate-400">Business overview · {last.month}</p>
        </div>
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">Demo data</span>
      </header>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Revenue" value={`$${last.revenue.toLocaleString()}`} sub={pct(last.revenue, prev.revenue)} />
        <Card label="Active users" value={last.users.toLocaleString()} sub={pct(last.users, prev.users)} />
        <Card label="Churn" value={`${last.churn}%`} sub={`${(last.churn - prev.churn).toFixed(2)} pts`} />
        <Card label="ARPU" value={`$${(last.revenue / last.users).toFixed(2)}`} sub="revenue / user" />
      </section>
      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-2">
          <h2 className="mb-4 font-semibold">Revenue</h2>
          <RevenueChart data={series} />
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <h2 className="mb-4 font-semibold">🤖 AI insights</h2>
          <ul className="space-y-3 text-sm text-slate-300">
            {insights(series).map((t) => (
              <li key={t} className="rounded-lg bg-slate-800/60 p-3">{t}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 lg:col-span-3">
          <h2 className="mb-4 font-semibold">Active users</h2>
          <UsersChart data={series} />
        </div>
      </section>
    </main>
  );
}
