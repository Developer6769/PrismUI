import { useState, type ReactNode } from "react";
import { ArrowRight, Check, Copy, ExternalLink, Package, Sparkles, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { DisplayHeading } from "../components/ui/DisplayHeading";
import { Eyebrow } from "../components/ui/Eyebrow";
import { cn } from "../utils/cn";
import { container } from "../classes/container";
import { ISSUES_URL } from "../data/site";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const installCommand = "npm install tailwindcss @tailwindcss/vite";
const sections = ["Introduction", "Installation", "Components", "Customization", "Accessibility", "Support"];
const swatches = ["#a78bfa", "#60a5fa", "#5eead4", "#fb8b75", "#f472b6"];
const inlineLink = "mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent transition hover:gap-3";

function DocsSection({ id, step, title, children }: { id: string; step: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-b border-line py-12 last:border-0">
      <span className="font-mono text-xs uppercase tracking-[.14em] text-muted-2">{step}</span>
      <h2 className="mt-3 text-3xl font-medium tracking-tight">{title}</h2>
      <div className="mt-4 max-w-2xl space-y-4 text-base leading-7 text-muted">{children}</div>
    </section>
  );
}

export default function DocsPage() {
  useDocumentTitle("Documentation");
  const { copied, copy } = useCopyToClipboard();
  const [active, setActive] = useState("Installation");

  return (
    <main className={`${container} pb-8`}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Documentation" }]} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <span className="mb-3 block px-3 text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">Getting started</span>
          <nav className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible" aria-label="Documentation sections">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => { setActive(section); document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}
                className={cn("whitespace-nowrap rounded-lg px-3 py-2 text-left text-sm transition", active === section ? "bg-tint font-medium text-accent" : "text-muted hover:bg-surface-3 hover:text-fg")}
              >
                {section}
              </button>
            ))}
          </nav>
          <div className="mt-6 hidden items-start gap-3 rounded-xl border border-line bg-surface p-4 text-sm lg:flex">
            <Sparkles size={15} className="mt-0.5 text-accent" />
            <span>Made for makers.<small className="mt-1 block text-xs text-muted">Built with a little more care.</small></span>
          </div>
        </aside>

        <article>
          <Eyebrow dot>The Prism guide</Eyebrow>
          <DisplayHeading className="mt-4" accent="well documented.">Good things,</DisplayHeading>
          <p className="mt-5 max-w-xl text-lg leading-8 text-muted">A small guide to getting started with Prism. Everything you need to bring thoughtful UI into your next project.</p>

          <div className="mt-8">
            <DocsSection id="introduction" step="01 — Hello there" title="Start with good building blocks.">
              <p>Prism is a collection of carefully considered interface patterns built for your real-world projects. Browse the library, preview each piece, and make it your own before it ever makes it into your codebase.</p>
              <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-tint text-accent"><Sparkles size={15} /></span>
                <span className="text-sm"><strong className="block font-medium text-fg">Made to be remixed.</strong>Every component is a starting point. Change the details, add your own touch, make something yours.</span>
              </div>
            </DocsSection>

            <DocsSection id="installation" step="02 — Get set up" title="Make yourself at home.">
              <p>Use a component directly in your React project. Prism components are built with familiar patterns and are ready to adapt to your own design system.</p>
              <div className="overflow-hidden rounded-xl border border-line bg-[#0e0e11] text-[#d9d6de]">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2 text-[11px] uppercase tracking-[.14em] text-white/45">
                  <Terminal size={14} /><span className="flex-1">Terminal</span>
                  <button onClick={() => void copy(installCommand)} aria-label="Copy install command" className="grid size-7 place-items-center rounded-md text-white/60 transition hover:bg-white/10 hover:text-white">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </div>
                <code className="block overflow-x-auto px-4 py-4 font-mono text-sm"><i className="mr-2 not-italic text-violet-300">$</i>{installCommand}</code>
              </div>
              <p className="flex items-center gap-2 text-sm"><Package size={13} /> Add <code className="rounded bg-surface-3 px-1.5 py-0.5 font-mono text-xs text-fg">@import "tailwindcss";</code> to your CSS entry, then paste in a component.</p>
            </DocsSection>

            <DocsSection id="components" step="03 — Find your piece" title="Browse. Preview. Make it yours.">
              <p>Every component has its own live preview. Try out different colors and border radii, switch between light and dark, and resize the canvas to check responsive layouts before copying the code.</p>
              <Link to="/components" className={inlineLink}>Explore all components <ArrowRight size={14} /></Link>
            </DocsSection>

            <DocsSection id="customization" step="04 — Your kind of color" title="It should feel like you.">
              <p>Our examples use a quiet, neutral palette as a starting point. Adjust the accent color and corner radius right in each preview. Use them as inspiration for the design tokens in your own project.</p>
              <div className="flex items-center gap-2">
                {swatches.map((color) => <i key={color} style={{ background: color }} className="size-6 rounded-full" />)}
                <span className="ml-2 text-sm text-muted">Thoughtful colors, happy details.</span>
              </div>
            </DocsSection>

            <DocsSection id="accessibility" step="05 — Built for everyone" title="Good design includes everyone.">
              <p>We aim for semantic markup, keyboard-friendly interactions, visible focus states, and clear labels. Adapt each component to meet the accessibility needs of your own product.</p>
              <a className={inlineLink} href="https://www.w3.org/WAI/" target="_blank" rel="noreferrer">Learn about web accessibility <ExternalLink size={13} /></a>
            </DocsSection>

            <DocsSection id="support" step="06 — We're here" title="Need a hand?">
              <p>Found a bug or have an idea? Open an issue on the project repository, or send a note and we'll help you get unstuck.</p>
              <a className={inlineLink} href={ISSUES_URL} target="_blank" rel="noreferrer">Open an issue <ExternalLink size={13} /></a>
            </DocsSection>

            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5">
              <span className="text-sm"><strong className="block font-medium text-fg">Ready when you are.</strong><small className="text-xs text-muted">Find a component and make it yours.</small></span>
              <Link to="/components" className="inline-flex items-center gap-2 text-sm font-medium text-accent">Open the library <ArrowRight size={14} /></Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
