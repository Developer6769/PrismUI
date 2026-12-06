import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, Code2, Copy, Monitor, Smartphone, Tablet } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { templates } from "../data/components";
import TemplatePreview from "../components/TemplatePreview";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { getTemplateCode } from "../utils/templateCode";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function TemplateDetailPage() {
  const { slug } = useParams();
  return <TemplateDetailPageContent key={slug} slug={slug} />;
}

function TemplateDetailPageContent({ slug }: { slug?: string }) {
  const template = templates.find((item) => item.slug === slug);
  useDocumentTitle(template?.title ?? "Template not found");
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 600px)").matches ? "mobile" : "desktop",
  );
  const { copied, copy } = useCopyToClipboard();

  if (!template) return <main className="not-found page-width flex min-h-[520px] flex-col items-start justify-center"><span className="eyebrow">NOTHING TO SEE HERE</span><h1>That template<br /><span>isn’t here yet.</span></h1><Link to="/templates" className="button-primary mt-2.5">Back to templates <ArrowLeft size={15} /></Link></main>;
  const code = getTemplateCode(template);
  return (
    <main className="template-detail-page page-width">
      <div className="breadcrumbs page-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/templates">Templates</Link><span>/</span><strong>{template.title}</strong></div>
      <Link to="/templates" className="back-library"><ArrowLeft size={14} /> ALL TEMPLATES</Link>
      <section className="template-detail-heading"><div><span className="eyebrow"><span className="eyebrow-dot" /> {template.category.toUpperCase()} TEMPLATE</span><h1>{template.title}<span>.</span></h1><p>{template.description}</p></div><div className="template-detail-ready"><Check size={12} /> READY TO REMIX</div></section>
      <section className="detail-workbench"><div className="workbench-toolbar"><div className="workbench-tabs"><button className={tab === "preview" ? "active" : ""} aria-pressed={tab === "preview"} onClick={() => setTab("preview")}><Monitor size={14} /> Preview</button><button className={tab === "code" ? "active" : ""} aria-pressed={tab === "code"} onClick={() => setTab("code")}><Code2 size={14} /> Code</button></div><div className="workbench-toolbar-right">{tab === "preview" && <div className="viewport-control"><button className={viewport === "desktop" ? "active" : ""} aria-pressed={viewport === "desktop"} onClick={() => setViewport("desktop")} aria-label="Desktop preview"><Monitor size={14} /></button><button className={viewport === "tablet" ? "active" : ""} aria-pressed={viewport === "tablet"} onClick={() => setViewport("tablet")} aria-label="Tablet preview"><Tablet size={14} /></button><button className={viewport === "mobile" ? "active" : ""} aria-pressed={viewport === "mobile"} onClick={() => setViewport("mobile")} aria-label="Mobile preview"><Smartphone size={14} /></button></div>}<button className="workbench-copy" onClick={() => void copy(code)}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? "Copied" : "Copy code"}</button></div></div>
        {tab === "preview" ? <div className={`template-detail-canvas viewport-${viewport}`}><div className="template-live-frame"><TemplatePreview kind={template.kind} /></div><span>{viewport.toUpperCase()} PREVIEW</span></div> : <div className="detail-code-panel"><div className="code-panel-top"><div><span className="code-file-icon"><Code2 size={13} /></span><span>{template.slug}.tsx</span><span className="code-language">TSX</span></div><span>REACT · TYPESCRIPT</span></div><pre className="code-editor"><code>{code}</code></pre><div className="code-editor-footer"><span><i /> All systems look good</span><span>UTF-8&nbsp;&nbsp; TypeScript JSX</span></div></div>}
      </section>
      <section className="template-detail-note"><span className="eyebrow"><ArrowUpRight size={12} /> MAKE IT YOURS</span><h2>A considered starting point.<br /><span>Your own good idea from here.</span></h2><p>Change the copy, make the colors feel like home, and add the pieces your product needs. Every part is ready for you to remix.</p><div className="template-tags">{template.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></section>
    </main>
  );
}
