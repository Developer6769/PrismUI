import { useState, type CSSProperties, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, Check, ChevronDown, Code2, Moon, Sun } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { components } from "../data/components";
import ComponentDemo from "../components/demos/ComponentDemo";
import CodeBlock from "../components/code/CodeBlock";
import { Workbench } from "../components/workbench/Workbench";
import { NotFoundView } from "../components/feedback/NotFoundView";
import { viewportPx } from "../components/workbench/viewportPx";
import { viewportWidths } from "../components/workbench/viewportWidths";
import { type Viewport } from "../components/workbench/Viewport";
import { type WorkbenchTab } from "../components/workbench/WorkbenchTab";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { Eyebrow } from "../components/ui/Eyebrow";
import { cn } from "../utils/cn";
import { container } from "../classes/container";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { getComponentCode } from "../utils/componentCode";
import { getComponentPrompt } from "../docs/getComponentPrompt";

const accents = [
  { name: "Iris", value: "#a78bfa" },
  { name: "Ocean", value: "#60a5fa" },
  { name: "Mint", value: "#5eead4" },
  { name: "Coral", value: "#fb8b75" },
  { name: "Rose", value: "#f472b6" },
  { name: "Amber", value: "#fbbf24" },
  { name: "Emerald", value: "#34d399" },
  { name: "Cyan", value: "#22d3ee" },
  { name: "Indigo", value: "#818cf8" },
  { name: "Fuchsia", value: "#e879f9" },
];

function normalizeHexColor(value: string) {
  const hex = value.trim().startsWith("#") ? value.trim() : `#${value.trim()}`;
  return /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(hex) ? hex.toLowerCase() : null;
}

export default function DetailPage() {
  const { slug } = useParams();
  return <DetailPageContent key={slug} slug={slug} />;
}

function DetailPageContent({ slug }: { slug?: string }) {
  const component = components.find((item) => item.slug === slug);
  useDocumentTitle(component?.name ?? "Component not found");
  const { copied, copy } = useCopyToClipboard();
  const { copied: promptCopied, copy: copyPrompt } = useCopyToClipboard();
  const [tab, setTab] = useState<WorkbenchTab>("preview");
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [light, setLight] = useState(false);
  const [accent, setAccent] = useState(accents[0].value);
  const [accentCode, setAccentCode] = useState(accents[0].value);
  const [accentError, setAccentError] = useState("");
  const [radius, setRadius] = useState(12);
  const [variation, setVariation] = useState("Default");

  if (!component) return <NotFoundView eyebrow="Nothing to see here" title="That component" accent="has wandered off." to="/components" label="Back to the library" />;
  const code = getComponentCode(component);

  function applyCustomAccent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const color = normalizeHexColor(accentCode);
    if (!color) {
      setAccentError("Enter a 3- or 6-digit hex code, like #A78BFA.");
      return;
    }
    setAccent(color);
    setAccentCode(color);
    setAccentError("");
  }

  const related = components.filter((item) => item.category === component.category && item.slug !== component.slug).slice(0, 3);
  const settingRow = "flex flex-col gap-3 border-b border-line py-5 last:border-0 sm:flex-row sm:items-center sm:justify-between";
  const segment = (active: boolean) => cn("inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition", active ? "bg-surface-3 text-fg" : "text-muted hover:text-fg");

  return (
    <main className={`${container} pb-8`}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Components", to: "/components" }, { label: component.name }]} />
      <Link to="/components" className="mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[.14em] text-muted transition hover:text-fg"><ArrowLeft size={14} /> All components</Link>

      <section className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Eyebrow dot>{component.category} component</Eyebrow>
          <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.045em]">{component.name}<span className="text-accent">.</span></h1>
          <p className="mt-4 text-base leading-7 text-muted">{component.description}</p>
          <button type="button" onClick={() => void copyPrompt(getComponentPrompt(component))} className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-sm text-muted transition hover:border-muted-2 hover:text-fg">
            {promptCopied ? <Check size={14} className="text-accent" /> : <Bot size={14} />}
            <span aria-live="polite">{promptCopied ? "Copied for your AI tool" : "Copy for AI"}</span>
          </button>
        </div>
        <div className="hidden text-right text-[11px] uppercase tracking-[.14em] text-muted-2 md:block">
          <span>Prism component</span>
          <strong className="block text-2xl font-medium tracking-normal text-fg">No. {String(components.indexOf(component) + 1).padStart(3, "0")}</strong>
          <span>Released May 2025</span>
        </div>
      </section>

      <Workbench tab={tab} onTab={setTab} viewport={viewport} onViewport={setViewport} copied={copied} onCopy={() => void copy(code)}>
        {tab === "preview" ? (
          <div className={cn(
            `viewport-${viewport}`,
            "relative flex min-h-[26rem] items-center justify-center overflow-hidden p-6 transition-colors sm:p-10",
            "bg-[#0c0c0f] bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] bg-[size:17px_17px]",
            light && "light-canvas bg-[#f0eef2] bg-[radial-gradient(#2118300d_1px,transparent_1px)]",
          )}>
            <span className={cn("absolute right-4 top-3 text-[10px] font-medium tracking-[.14em]", light ? "text-black/40" : "text-white/35")}>{viewportPx[viewport]} PX</span>
            <div className={cn("preview-frame mx-auto transition-[max-width] duration-300", viewportWidths[viewport])}>
              <ComponentDemo kind={component.kind} accent={accent} radius={radius} light={light} variation={variation} />
            </div>
          </div>
        ) : <CodeBlock code={code} filename="component.tsx" />}
      </Workbench>

      <section className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="mb-2 flex items-end justify-between">
            <div><Eyebrow>Make it yours</Eyebrow><h2 className="mt-2 text-2xl font-medium tracking-tight">Play with the details.</h2></div>
            <span className="text-xs text-muted-2">01 — 04</span>
          </div>
          <div className="rounded-xl border border-line bg-surface px-5">
            <div className={settingRow}>
              <span><strong className="block text-sm font-medium">Preview theme</strong><small className="text-xs text-muted">See how it looks in your interface.</small></span>
              <div className="inline-flex rounded-lg border border-line bg-surface-2 p-0.5">
                <button className={segment(!light)} onClick={() => setLight(false)}><Moon size={13} /> Dark</button>
                <button className={segment(light)} onClick={() => setLight(true)}><Sun size={13} /> Light</button>
              </div>
            </div>
            <div className={settingRow}>
              <span><strong className="block text-sm font-medium">Accent color</strong><small className="text-xs text-muted">Set a new tone for this piece.</small></span>
              <div className="flex flex-col gap-2 sm:items-end">
                <div className="flex flex-wrap gap-1.5">
                  {accents.map((color) => (
                    <button key={color.value} onClick={() => { setAccent(color.value); setAccentCode(color.value); setAccentError(""); }}
                      style={{ "--swatch": color.value } as CSSProperties} aria-label={`${color.name} accent`} title={color.name}
                      className={cn("grid size-7 place-items-center rounded-full bg-[var(--swatch)] text-black/70 ring-offset-2 ring-offset-surface transition hover:scale-110", accent === color.value && "ring-2 ring-fg")}>
                      {accent === color.value && <Check size={12} />}
                    </button>
                  ))}
                </div>
                <form className="flex gap-2" onSubmit={applyCustomAccent}>
                  <input value={accentCode} onChange={(event) => { setAccentCode(event.target.value); setAccentError(""); }} maxLength={7} placeholder="#A78BFA"
                    aria-label="Custom accent color hex code" aria-invalid={Boolean(accentError)} aria-describedby={accentError ? "accent-code-error" : undefined}
                    className="h-8 w-28 rounded-md border border-line bg-surface-2 px-2.5 font-mono text-xs outline-none focus:border-accent" />
                  <button type="submit" className="h-8 rounded-md border border-line px-3 text-xs text-muted transition hover:text-fg">Apply</button>
                </form>
                {accentError && <small className="text-xs text-red-400" id="accent-code-error" role="alert">{accentError}</small>}
              </div>
            </div>
            <div className={settingRow}>
              <span><strong className="block text-sm font-medium">Corner radius</strong><small className="text-xs text-muted">Find the right amount of softness.</small></span>
              <div className="flex items-center gap-3">
                <input type="range" min="4" max="24" step="2" value={radius} onChange={(event) => setRadius(Number(event.target.value))} aria-label="Corner radius" className="w-40 accent-[var(--purple)]" />
                <span className="w-10 text-right font-mono text-xs text-muted">{radius}px</span>
              </div>
            </div>
            <div className={settingRow}>
              <span><strong className="block text-sm font-medium">Starting point</strong><small className="text-xs text-muted">Pick a variation that feels like you.</small></span>
              <label className="relative inline-flex">
                <select value={variation} onChange={(event) => setVariation(event.target.value)} aria-label="Component variation"
                  className="h-9 appearance-none rounded-lg border border-line bg-surface-2 pl-3 pr-8 text-sm outline-none focus:border-accent [&>option]:bg-surface">
                  <option>Default</option><option>Soft</option><option>Outline</option>
                </select>
                <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-muted" />
              </label>
            </div>
          </div>
        </div>

        <aside className="self-start rounded-xl border border-line bg-surface p-6">
          <div className="flex items-center justify-between"><Eyebrow><Code2 size={12} /> A quick note</Eyebrow><ArrowUpRight size={14} className="text-muted-2" /></div>
          <h3 className="mt-4 text-2xl font-medium leading-tight tracking-tight">Good design<br />is in the details.</h3>
          <p className="mt-3 text-sm leading-6 text-muted">This piece is a starting point, not a finish line. Make it fit your product, your people, and the way you like to work.</p>
          <div className="mt-5 flex flex-wrap gap-2">{component.tags.map((tag) => <span key={tag} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tag}</span>)}</div>
          <div className="mt-5 flex items-center justify-between rounded-lg border border-line bg-surface-2 px-3 py-2.5 text-xs"><span className="text-muted-2">Requires</span><code className="text-accent">Tailwind CSS v4+</code></div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <div className="mb-5 flex items-end justify-between">
            <div><Eyebrow>A few more good things</Eyebrow><h2 className="mt-2 text-2xl font-medium tracking-tight">Keep the good ideas going.</h2></div>
            <Link to="/components" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent">Browse everything <ArrowRight size={14} /></Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/components/${item.slug}`} className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 transition hover:border-accent/40 hover:bg-surface-2">
                <span><span className="block text-xs text-accent">{item.category}</span><strong className="mt-0.5 block text-base font-medium">{item.name}</strong></span>
                <ArrowUpRight size={15} className="text-muted-2 transition group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
