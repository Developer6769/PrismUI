import { DEyebrow } from "../kit/DEyebrow";
import { chartAreaPath } from "../data/chartAreaPath";
import { chartLinePath } from "../data/chartLinePath";
import { useDemo } from "../context/useDemo";

export function ChartDemo() {
  const { step } = useDemo();
  return (
    <article className="w-full max-w-lg rounded-xl border border-d-line bg-d-bg p-5">
      <div className="flex items-start justify-between">
        <span><DEyebrow>Revenue over time</DEyebrow><strong key={step} className="mt-1 block animate-fade-up text-2xl font-medium tracking-tight">{["$23,410", "$24,680", "$26,120"][step]}</strong></span>
        <span key={step} className="animate-pop rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-400">↗ {["5.4%", "8.2%", "11.6%"][step]}</span>
      </div>
      <svg viewBox="0 0 480 150" preserveAspectRatio="none" role="img" aria-label="Revenue fluctuating over time" className="mt-4 h-32 w-full">
        <defs><linearGradient id="demo-chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--demo-accent)" stopOpacity=".28" /><stop offset="1" stopColor="var(--demo-accent)" stopOpacity="0" /></linearGradient></defs>
        <path d={chartAreaPath} fill="url(#demo-chart-fill)" />
        <path d={chartLinePath} fill="none" stroke="var(--demo-accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-1 flex justify-between text-[10px] text-d-muted">{["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((month) => <span key={month}>{month}</span>)}</div>
    </article>
  );
}
