import { ArrowRight, ArrowUpRight, Check, Layers3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { templates } from "../data/components";

function TemplateVisual({ kind }: { kind: string }) {
  if (kind === "dashboard") return <div className="template-dashboard"><div className="template-mini-sidebar"><span className="template-mini-logo">p.</span><i /><i /><i /><i /></div><div className="template-mini-main"><div className="template-mini-top"><span>Good morning, Alex <span>✳</span></span><i /></div><div className="template-mini-stats"><i /><i /><i /></div><div className="template-mini-chart"><span /><i /></div><div className="template-mini-bottom"><i /><i /></div></div></div>;
  if (kind === "landing") return <div className="template-landing"><div className="template-landing-nav"><b>northstar.</b><span>About &nbsp; Work &nbsp; Notes</span><i /></div><div className="template-landing-content"><span>INDEPENDENT DIGITAL STUDIO</span><strong>Ideas that<br />find their <em>people.</em></strong><i>We make thoughtful things for a world that needs more of them.</i><b>Explore our work ↗</b></div><span className="template-landing-number">EST. 2019 — 2025</span></div>;
  if (kind === "auth") return <div className="template-auth"><div className="template-auth-side"><span>◈ &nbsp; SOMETHING GOOD</span><strong>A quieter place<br />to do your <em>best work.</em></strong><small>GOOD WORK, WELL MADE.</small></div><div className="template-auth-form"><b>Welcome back</b><span>Let’s pick up right where you left off.</span><i /><i /><button>Continue →</button><small>New here? Make an account</small></div></div>;
  return <div className="template-pricing"><div><span>MADE FOR SMALL TEAMS</span><strong>Simple plans.<br />Serious <em>momentum.</em></strong><small>One clear plan for the work that matters.</small></div><div className="template-pricing-plan"><span>STUDIO</span><strong>$24 <small>/ month</small></strong><i /><i /><i /><button>Get started →</button></div></div>;
}

export default function TemplatesPage() {
  return (
    <main className="templates-page page-width">
      <div className="breadcrumbs page-breadcrumb"><Link to="/">Home</Link><span>/</span><strong>Templates</strong></div>
      <section className="templates-heading"><div><span className="eyebrow"><Sparkles size={12} /> START SOMEWHERE GOOD</span><h1>Good ideas,<br /><span>ready to go.</span></h1><p>Complete starting points for your next big thing.<br className="desktop-break" /> Take a little inspiration. Make it entirely yours.</p></div><div className="template-heading-note"><span className="template-heading-icon"><Layers3 size={17} /></span><span><strong>Thoughtful by design.</strong><small>Every template is fully responsive,<br />easy to customize, and yours to remix.</small></span></div></section>
      <div className="template-filter-line"><span>THE STARTER COLLECTION <i /> 04 TEMPLATES</span><span>DESIGNED TO GET YOU THERE <ArrowUpRight size={13} /></span></div>
      <section className="templates-grid">{templates.map((template, index) => <article className="template-card" key={template.slug}><Link className={`template-visual template-visual-${template.kind}`} to={`/templates/${template.slug}`} aria-label={`Preview ${template.title}`}><TemplateVisual kind={template.kind} /><span className="template-visual-link"><ArrowUpRight size={15} /></span><span className="template-card-number">0{index + 1}</span></Link><div className="template-info"><div><span className="component-category">{template.category}</span><h2>{template.title}</h2></div><span className="template-ready"><Check size={12} /> READY TO REMIX</span><p>{template.description}</p><div className="template-bottom"><div className="template-tags">{template.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><Link to={`/templates/${template.slug}`} aria-label={`Explore ${template.title}`}><ArrowRight size={16} /></Link></div></div></article>)}</section>
      <section className="templates-end"><span className="eyebrow">A LITTLE LESS BLANK CANVAS</span><h2>Start with a spark.<br /><span>See where it takes you.</span></h2><p>Everything here is a beginning, not a boundary.</p><Link to="/components" className="button-primary">Explore individual components <ArrowRight size={15} /></Link></section>
    </main>
  );
}
