import { type ReactNode } from "react";

export function DocsSection({ id, step, title, children }: { id: string; step: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-line py-12 last:border-0">
      <span className="font-mono text-xs uppercase tracking-[.14em] text-muted-2">{step}</span>
      <h2 className="mt-3 text-3xl font-medium tracking-tight">{title}</h2>
      <div className="mt-4 max-w-2xl space-y-4 text-base leading-7 text-muted">{children}</div>
    </section>
  );
}
