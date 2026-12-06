import type { ComponentProps, ReactNode } from "react";
import { cn } from "../cn";

/** Every template renders inside a container so it can respond to the preview width, not the window width.
 *  The wrapper is the query container; `className` styles the inner element, which may itself use @-variants. */
export function Frame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className="@container w-full overflow-hidden">
      <div className={cn("font-sans text-sm leading-6", className)} {...props} />
    </div>
  );
}

export const overline = "text-[10px] font-medium uppercase tracking-[.16em]";

export function SiteHeader({ brand, links, action, className }: { brand: ReactNode; links?: string[]; action?: ReactNode; className?: string }) {
  return (
    <header className={cn("flex items-center justify-between gap-4 border-b px-5 py-4 @2xl:px-10 @2xl:py-5", className)}>
      <a className="text-base font-semibold tracking-tight">{brand}</a>
      <nav className="flex items-center gap-4 text-xs @2xl:gap-6">
        {links?.map((link) => <a key={link} className="hidden opacity-70 @md:inline">{link}</a>)}
        {action}
      </nav>
    </header>
  );
}

export function PillButton({ className, ...props }: ComponentProps<"button">) {
  return <button type="button" className={cn("inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition hover:opacity-90", className)} {...props} />;
}

export function Serif({ children, className }: { children: ReactNode; className?: string }) {
  return <em className={cn("font-serif font-normal italic", className)}>{children}</em>;
}
