import type { ReactNode } from "react";
import { cn } from "../../../utils/cn";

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
