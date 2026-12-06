import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/** Standard page gutter + max width. */
export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

type ButtonVariant = "primary" | "secondary" | "ghost";

export function buttonClass(variant: ButtonVariant = "primary", extra?: string) {
  return cn(
    "inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 text-sm font-medium transition duration-200 active:translate-y-px",
    variant === "primary" && "bg-accent text-accent-fg hover:brightness-110",
    variant === "secondary" && "border border-line bg-surface text-fg hover:border-muted-2 hover:bg-surface-2",
    variant === "ghost" && "text-muted hover:bg-surface-3 hover:text-fg",
    extra,
  );
}

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

export function Eyebrow({ children, dot, className }: { children: ReactNode; dot?: boolean; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-muted", className)}>
      {dot && <span className="size-1.5 rounded-full bg-accent" />}
      {children}
    </span>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-6 text-sm text-muted-2">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.to ? <Link to={item.to} className="transition hover:text-fg">{item.label}</Link> : <strong className="font-medium text-fg">{item.label}</strong>}
        </span>
      ))}
    </nav>
  );
}

/** Large display heading with an italic serif second line. */
export function DisplayHeading({ children, accent, className }: { children: ReactNode; accent?: ReactNode; className?: string }) {
  return (
    <h1 className={cn("text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1] tracking-[-0.045em] text-fg", className)}>
      {children}
      {accent && (
        <>
          <br />
          <span className="font-serif font-normal italic tracking-[-0.03em] text-accent-soft">{accent}</span>
        </>
      )}
    </h1>
  );
}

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

export const surfaceCard = "rounded-xl border border-line bg-surface";
