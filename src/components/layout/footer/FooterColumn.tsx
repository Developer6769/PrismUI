export function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-medium uppercase tracking-[.14em] text-muted-2">{title}</span>
      {children}
    </div>
  );
}
