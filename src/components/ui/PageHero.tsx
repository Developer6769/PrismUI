import type { ReactNode } from "react";
import { DisplayHeading } from "./DisplayHeading";
import { Eyebrow } from "./Eyebrow";

export function PageHero({ eyebrow, title, accent, children, aside }: { eyebrow: ReactNode; title: ReactNode; accent: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="flex flex-col justify-between gap-8 border-b border-line pb-10 pt-4 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <Eyebrow dot>{eyebrow}</Eyebrow>
        <DisplayHeading className="mt-5">{title}<br /><span className="font-serif font-normal italic tracking-[-0.03em] text-accent-soft">{accent}</span></DisplayHeading>
        {children && <p className="mt-5 max-w-xl text-base leading-7 text-muted">{children}</p>}
      </div>
      {aside}
    </section>
  );
}
