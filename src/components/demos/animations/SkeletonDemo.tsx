export function SkeletonDemo() {
  const bar = "block h-3 animate-shimmer rounded-full bg-[linear-gradient(110deg,var(--d-soft)_28%,var(--d-line)_42%,var(--d-soft)_56%)] bg-[length:220%_100%]";
  return (
    <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-d-line bg-d-bg p-4" role="status" aria-busy="true" aria-label="Loading content">
      <span className={`${bar} size-12 shrink-0 rounded-full`} />
      <div className="grid flex-1 gap-2.5"><i className={`${bar} w-3/4`} /><i className={bar} /><i className={`${bar} w-1/2`} /></div>
    </div>
  );
}
