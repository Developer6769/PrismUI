export function GradientDemo() {
  return (
    <div className="relative grid aspect-[4/3] w-full max-w-xs content-between overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--demo-accent),#1b1530_70%,#0d0a1a)] p-6 text-white">
      <span className="text-[10px] font-medium uppercase tracking-[.16em] text-white/70">Color study 01</span>
      <strong className="text-4xl font-medium leading-none tracking-[-0.04em]">Quiet<br />confidence.</strong>
      <span className="text-[10px] tracking-[.16em] text-white/60">IRIS · 04 / 08</span>
    </div>
  );
}
