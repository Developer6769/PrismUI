import { useState, type CSSProperties, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, Code2, Copy, Monitor, Moon, Smartphone, Tablet, Sun } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { components } from "../data/components";
import ComponentDemo from "../components/ComponentDemo";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { getComponentCode } from "../utils/componentCode";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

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
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [light, setLight] = useState(false);
  const [accent, setAccent] = useState(accents[0].value);
  const [accentCode, setAccentCode] = useState(accents[0].value);
  const [accentError, setAccentError] = useState("");
  const [radius, setRadius] = useState(12);
  const [variation, setVariation] = useState("Default");

  if (!component) return <main className="not-found page-width flex min-h-[520px] flex-col items-start justify-center"><span className="eyebrow">NOTHING TO SEE HERE</span><h1>That component<br /><span>has wandered off.</span></h1><Link to="/components" className="button-primary mt-2.5">Back to the library <ArrowLeft size={15} /></Link></main>;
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

  return (
    <main className="detail-page page-width">
      <div className="breadcrumbs page-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/components">Components</Link><span>/</span><strong>{component.name}</strong></div>
      <Link to="/components" className="back-library"><ArrowLeft size={14} /> ALL COMPONENTS</Link>
      <section className="detail-heading"><div><span className="eyebrow"><span className="eyebrow-dot" /> {component.category.toUpperCase()} COMPONENT</span><h1>{component.name}<span className="detail-period">.</span></h1><p>{component.description}</p></div><div className="detail-heading-meta"><span>PRISM COMPONENT</span><strong>NO. {String(components.indexOf(component) + 1).padStart(3, "0")}</strong><span>RELEASED MAY 2025</span></div></section>
      <section className="detail-workbench">
        <div className="workbench-toolbar"><div className="workbench-tabs"><button className={tab === "preview" ? "active" : ""} aria-pressed={tab === "preview"} onClick={() => setTab("preview")}><Monitor size={14} /> Preview</button><button className={tab === "code" ? "active" : ""} aria-pressed={tab === "code"} onClick={() => setTab("code")}><Code2 size={14} /> Code</button></div><div className="workbench-toolbar-right">{tab === "preview" && <div className="viewport-control"><button className={viewport === "desktop" ? "active" : ""} aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")} aria-label="Desktop preview"><Monitor size={14} /></button><button className={viewport === "tablet" ? "active" : ""} aria-pressed={viewport === "tablet"} onClick={() => setViewport("tablet")} aria-label="Tablet preview"><Tablet size={14} /></button><button className={viewport === "mobile" ? "active" : ""} aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")} aria-label="Mobile preview"><Smartphone size={14} /></button></div>}<button className="workbench-copy" onClick={() => void copy(code)}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}</button></div></div>
        {tab === "preview" ? <div className={`detail-preview-canvas viewport-${viewport} ${light ? "light-canvas" : ""}`}><div className="canvas-grid" /><div className="viewport-size-label">{viewport === "desktop" ? "1440" : viewport === "tablet" ? "768" : "390"} PX</div><div className="preview-frame"><ComponentDemo kind={component.kind} accent={accent} radius={radius} light={light} variation={variation} /></div></div> : <div className="detail-code-panel"><div className="code-panel-top"><div><span className="code-file-icon"><Code2 size={13} /></span><span>component.tsx</span><span className="code-language">TSX</span></div><span>REACT · TYPESCRIPT</span></div><pre className="code-editor"><code>{code.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|<\/?[A-Za-z][\w.-]*|<\/?|\b(?:import|from|export|function|return|className|const)\b)/g).map((token, index) => {
          const className = token.startsWith("\"") || token.startsWith("'") ? "syntax-string" : token.startsWith("<") ? "syntax-tag" : /^(import|from|export|function|return|className|const)$/.test(token) ? "syntax-keyword" : "";
          return <span className={className} key={`${token}-${index}`}>{token}</span>;
        })}</code></pre><div className="code-editor-footer"><span><i /> All systems look good</span><span>UTF-8&nbsp;&nbsp; TypeScript JSX</span></div></div>}
      </section>
      <section className="detail-lower"><div className="detail-settings"><div className="detail-section-title"><div><span className="eyebrow">MAKE IT YOURS</span><h2>Play with the details.</h2></div><span className="settings-count">01 — 04</span></div><div className="setting-row theme-setting"><span><strong>Preview theme</strong><small>See how it looks in your interface.</small></span><div className="segmented-control"><button className={!light ? "selected" : ""} onClick={() => setLight(false)}><Moon size={13} /> Dark</button><button className={light ? "selected" : ""} onClick={() => setLight(true)}><Sun size={13} /> Light</button></div></div><div className="setting-row accent-setting"><span><strong>Accent color</strong><small>Set a new tone for this piece.</small></span><div className="accent-controls"><div className="accent-options">{accents.map((color) => <button key={color.value} className={accent === color.value ? "selected" : ""} onClick={() => { setAccent(color.value); setAccentCode(color.value); setAccentError(""); }} style={{ "--swatch": color.value } as CSSProperties} aria-label={`${color.name} accent`} title={color.name}>{accent === color.value && <Check size={12} />}</button>)}</div><form className="accent-code-form" onSubmit={applyCustomAccent}><input value={accentCode} onChange={(event) => { setAccentCode(event.target.value); setAccentError(""); }} maxLength={7} placeholder="#A78BFA" aria-label="Custom accent color hex code" aria-invalid={Boolean(accentError)} aria-describedby={accentError ? "accent-code-error" : undefined} /><button type="submit">Apply</button></form>{accentError && <small className="accent-code-error" id="accent-code-error" role="alert">{accentError}</small>}</div></div><div className="setting-row radius-setting"><span><strong>Corner radius</strong><small>Find the right amount of softness.</small></span><div className="radius-control"><input type="range" min="4" max="24" step="2" value={radius} onChange={(event) => setRadius(Number(event.target.value))} aria-label="Corner radius" /><span>{radius}px</span></div></div><div className="setting-row variation-setting"><span><strong>Starting point</strong><small>Pick a variation that feels like you.</small></span><label className="variation-select"><select value={variation} onChange={(event) => setVariation(event.target.value)} aria-label="Component variation"><option>Default</option><option>Soft</option><option>Outline</option></select><ChevronDown size={13} /></label></div></div>
        <aside className="detail-side-note"><span className="side-note-top"><span className="eyebrow"><Code2 size={12} /> A QUICK NOTE</span><ArrowUpRight size={14} /></span><h3>Good design<br />is in the details.</h3><p>This piece is a starting point, not a finish line. Make it fit your product, your people, and the way you like to work.</p><div className="component-tags">{component.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="detail-install"><span>REQUIRES</span><code>Tailwind CSS v4+</code></div></aside></section>
      <section className="detail-related"><div><span className="eyebrow">A FEW MORE GOOD THINGS</span><h2>Keep the good ideas going.</h2></div><Link to="/components" className="section-arrow-link">Browse everything <ArrowRight size={14} /></Link></section>
      <div className="detail-related-links">{components.filter((item) => item.category === component.category && item.slug !== component.slug).slice(0, 3).map((item) => <Link key={item.slug} to={`/components/${item.slug}`}><span>{item.category}</span><strong>{item.name}</strong><ArrowUpRight size={15} /></Link>)}</div>
    </main>
  );
}
