export function LoadingDemo() {
  return (
    <div className="grid justify-items-center gap-4 text-sm text-d-muted" role="status">
      <span className="size-8 animate-spin-slow rounded-full border-2 border-d-line border-t-demo" />
      <span>Finding your next idea…</span>
      <span className="relative block h-1 w-40 overflow-hidden rounded-full bg-d-soft"><i className="absolute inset-y-0 left-0 block w-2/5 animate-loading-bar rounded-full bg-demo" /></span>
    </div>
  );
}
