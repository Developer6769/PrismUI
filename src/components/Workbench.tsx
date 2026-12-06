import type { ReactNode } from "react";
import { ArrowLeft, Check, Code2, Copy, Monitor, Smartphone, Tablet } from "lucide-react";
import { ButtonLink, Eyebrow } from "./ui";
import { cn } from "./cn";
import type { Viewport, WorkbenchTab } from "./workbenchConfig";

const tabClass = (active: boolean) => cn(
  "inline-flex h-full items-center gap-2 border-b-2 px-1 text-sm transition",
  active ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg",
);

const viewportIcons = { desktop: Monitor, tablet: Tablet, mobile: Smartphone } as const;

interface WorkbenchProps {
  tab: WorkbenchTab;
  onTab: (tab: WorkbenchTab) => void;
  viewport: Viewport;
  onViewport: (viewport: Viewport) => void;
  copied: boolean;
  onCopy: () => void;
  children: ReactNode;
}

export function Workbench({ tab, onTab, viewport, onViewport, copied, onCopy, children }: WorkbenchProps) {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex h-12 items-center justify-between gap-3 border-b border-line px-3 sm:px-4">
        <div className="flex h-full gap-5">
          <button className={tabClass(tab === "preview")} aria-pressed={tab === "preview"} onClick={() => onTab("preview")}><Monitor size={14} /> Preview</button>
          <button className={tabClass(tab === "code")} aria-pressed={tab === "code"} onClick={() => onTab("code")}><Code2 size={14} /> Code</button>
        </div>
        <div className="flex items-center gap-2">
          {tab === "preview" && (
            <div className="flex rounded-lg border border-line bg-surface-2 p-0.5">
              {(Object.keys(viewportIcons) as Viewport[]).map((name) => {
                const Icon = viewportIcons[name];
                return (
                  <button key={name} aria-label={`${name[0].toUpperCase()}${name.slice(1)} preview`} aria-pressed={viewport === name} onClick={() => onViewport(name)}
                    className={cn("grid size-7 place-items-center rounded-md transition", viewport === name ? "bg-surface-3 text-fg" : "text-muted hover:text-fg")}>
                    <Icon size={14} />
                  </button>
                );
              })}
            </div>
          )}
          <button onClick={onCopy} aria-label="Copy code" className="inline-flex h-8 items-center gap-2 rounded-lg border border-line px-3 text-sm text-muted transition hover:border-muted-2 hover:text-fg">
            {copied ? <Check size={14} /> : <Copy size={14} />}<span className="hidden sm:inline">{copied ? "Copied" : "Copy code"}</span>
          </button>
        </div>
      </div>
      {children}
    </section>
  );
}

export function NotFoundView({ eyebrow, title, accent, to, label }: { eyebrow: string; title: string; accent: string; to: string; label: string }) {
  return (
    <main className="mx-auto flex min-h-[520px] w-full max-w-[1200px] flex-col items-start justify-center px-5 sm:px-8">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-5 text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.045em]">
        {title}<br /><span className="font-serif font-normal italic text-accent-soft">{accent}</span>
      </h1>
      <ButtonLink to={to} className="mt-8">{label} <ArrowLeft size={15} /></ButtonLink>
    </main>
  );
}
