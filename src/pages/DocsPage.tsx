import { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink, Package, Sparkles, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const installCommand = "npm install tailwindcss @tailwindcss/vite";

export default function DocsPage() {
  useDocumentTitle("Documentation");
  const { copied, copy } = useCopyToClipboard();
  const [active, setActive] = useState("Installation");
  const sections = ["Introduction", "Installation", "Components", "Customization", "Accessibility", "Support"];
  return (
    <main className="docs-page page-width">
      <div className="breadcrumbs page-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Documentation</strong></div>
      <div className="docs-layout"><aside className="docs-sidebar"><span className="eyebrow">GETTING STARTED</span>{sections.map((section) => <button key={section} className={active === section ? "active" : ""} onClick={() => { setActive(section); document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}>{section}</button>)}<div className="docs-sidebar-note"><Sparkles size={15} /><span>Made for makers.<br /><small>Built with a little more care.</small></span></div></aside>
        <article className="docs-content"><span className="eyebrow"><span className="eyebrow-dot" /> THE PRISM GUIDE</span><h1>Good things,<br /><span>well documented.</span></h1><p className="docs-lede">A small guide to getting started with Prism. Everything you need to bring thoughtful UI into your next project.</p>
          <section id="introduction" className="docs-section"><span className="docs-step">01 — HELLO THERE</span><h2>Start with good building blocks.</h2><p>Prism is a collection of carefully considered interface patterns built for your real-world projects. Browse the library, preview each piece, and make it your own before it ever makes it into your codebase.</p><div className="docs-callout"><span className="docs-callout-icon"><Sparkles size={15} /></span><span><strong>Made to be remixed.</strong><small>Every component is a starting point. Change the details, add your own touch, make something yours.</small></span></div></section>
          <section id="installation" className="docs-section"><span className="docs-step">02 — GET SET UP</span><h2>Make yourself at home.</h2><p>Use a component directly in your React project. Prism components are built with familiar patterns and are ready to adapt to your own design system.</p><div className="code-install"><div><Terminal size={14} /><span>TERMINAL</span><button onClick={() => void copy(installCommand)} aria-label="Copy install command">{copied ? <Check size={14} /> : <Copy size={14} />}</button></div><code><i>$</i> {installCommand}</code></div><p className="docs-footnote"><Package size={13} /> Add <code>@import "tailwindcss";</code> to your CSS entry, then paste in a component.</p></section>
          <section id="components" className="docs-section"><span className="docs-step">03 — FIND YOUR PIECE</span><h2>Browse. Preview. Make it yours.</h2><p>Every component has its own live preview. Try out different colors and border radii, switch between light and dark, and resize the canvas to check responsive layouts before copying the code.</p><Link to="/components" className="docs-inline-link">Explore all components <ArrowRight size={14} /></Link></section>
          <section id="customization" className="docs-section"><span className="docs-step">04 — YOUR KIND OF COLOR</span><h2>It should feel like you.</h2><p>Our examples use a quiet, neutral palette as a starting point. Adjust the accent color and corner radius right in each preview. Use them as inspiration for the design tokens in your own project.</p><div className="docs-swatches"><i /><i /><i /><i /><i /><span>Thoughtful colors, happy details.</span></div></section>
          <section id="accessibility" className="docs-section"><span className="docs-step">05 — BUILT FOR EVERYONE</span><h2>Good design includes everyone.</h2><p>We aim for semantic markup, keyboard-friendly interactions, visible focus states, and clear labels. Adapt each component to meet the accessibility needs of your own product.</p><a className="docs-inline-link" href="https://www.w3.org/WAI/" target="_blank" rel="noreferrer">Learn about web accessibility <ExternalLink size={13} /></a></section>
          <section id="support" className="docs-section"><span className="docs-step">06 — WE'RE HERE</span><h2>Need a hand?</h2><p>Found a bug or have an idea? Open an issue on the project repository, or send a note and we'll help you get unstuck.</p><a className="docs-inline-link" href="https://github.com/Developer6769/PrismUI/issues" target="_blank" rel="noreferrer">Open an issue <ExternalLink size={13} /></a></section>
          <div className="docs-next"><span><strong>Ready when you are.</strong><small>Find a component and make it yours.</small></span><Link to="/components">Open the library <ArrowRight size={14} /></Link></div>
        </article></div>
    </main>
  );
}
