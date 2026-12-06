import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Layers3, Search, Sparkles, WandSparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { categories, components, templates, type ComponentCategory } from "../data/components";
import ComponentCard from "../components/ComponentCard";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function HomePage() {
  useDocumentTitle();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const featured = components.filter((item) => item.featured).slice(0, 3);
  const recent = components.filter((item) => item.added).slice(0, 3);
  const categoryDescriptions: Record<ComponentCategory, string> = {
    Basic: "Everyday building blocks for polished interfaces.",
    Forms: "Thoughtful inputs that make getting things done easier.",
    Navigation: "Clear ways to find your place and move around.",
    Overlays: "Focused details, helpful prompts, and feedback.",
    Sections: "Complete content patterns for expressive pages.",
    Dashboard: "Useful views for metrics, work, and updates.",
    Animations: "A little motion to make interactions feel alive.",
  };

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    navigate(`/components?q=${encodeURIComponent(query)}`);
  }

  return (
    <main>
      <section className="home-hero page-width">
        <div className="hero-copy">
          <motion.div className="hero-kicker" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}><span className="kicker-spark"><Sparkles size={13} /></span> COMPONENTS + TEMPLATES FOR WHAT’S NEXT <span className="kicker-line" /></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.06 }}>Build faster.<br /><span>Design better.</span></motion.h1>
          <motion.p className="hero-subtitle" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }}>Explore {components.length} components and {templates.length} starter templates. Preview what you need, then copy code to make it yours.</motion.p>
          <motion.form className="hero-search" onSubmit={submitSearch} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${components.length} components...`} aria-label="Search components" /><button aria-label="Search"><ArrowRight size={17} /></button></motion.form>
          <div className="hero-actions"><Link to="/components" className="button-primary">Explore components <ArrowRight size={15} /></Link><Link to="/templates" className="button-quiet">Browse templates <ArrowUpRight size={15} /></Link></div>
          <div className="hero-library-stats"><Link to="/components" className="hero-proof-stat"><strong>{components.length}</strong><span>COMPONENTS</span></Link><Link to="/templates" className="hero-proof-stat"><strong>{templates.length}</strong><span>TEMPLATES</span></Link><Link to="/components" className="hero-proof-stat"><strong>{categories.length}</strong><span>COLLECTIONS</span></Link></div>
        </div>
        <motion.div className="hero-showcase" initial={{ opacity: 0, scale: 0.97, x: 8 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.16 }}>
          <div className="showcase-orbit orbit-one" /><div className="showcase-orbit orbit-two" />
          <div className="showcase-topline"><span><i /> COMPONENT SPOTLIGHT</span><span>HERO · EDITORIAL</span></div>
          <div className="showcase-window"><div className="showcase-window-bar"><div className="window-dots"><i /><i /><i /></div><span>your-next-idea.com</span><ArrowUpRight size={13} /></div><div className="showcase-window-content"><span className="showcase-brand">common<span>ground</span></span><div className="showcase-navigation"><span>Our approach</span><span>Journal</span><button>Let’s talk <ArrowUpRight size={12} /></button></div><div className="showcase-hero-copy"><span className="demo-eyebrow"><span className="demo-live-dot" /> GOOD IDEAS, GROWN TOGETHER</span><h2>Make room<br />for <em>what’s next.</em></h2><p>A little more space for the work that<br />moves all of us forward.</p><button className="showcase-pill">Discover our studio <ArrowRight size={13} /></button></div><div className="showcase-side-note"><span>PREVIEW</span><i /></div><div className="showcase-bottom"><span>INDEPENDENT BY NATURE</span><span>SCROLL TO EXPLORE <ArrowDownRight size={12} /></span></div></div></div>
          <div className="showcase-note"><span className="note-icon"><WandSparkles size={15} /></span><span><strong>Hero — Editorial</strong><small>One of {components.length} carefully crafted pieces</small></span><span className="note-plus">+</span></div>
          <div className="showcase-floating-label"><span className="floating-dot" /> DESIGN SYSTEM READY</div>
        </motion.div>
        <div className="hero-bottom-note"><span>SCROLL TO FIND YOUR FLOW</span><div /></div>
      </section>

      <section className="home-section page-width">
        <div className="section-heading"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>Made for the<br className="mobile-only" /> details that matter.</h2></div><p>Useful pieces, considered down to the last pixel.<br />Take what you need. Make it yours.</p><Link to="/components" className="section-arrow-link">See all components <ArrowRight size={15} /></Link></div>
        <div className="component-grid featured-grid">{featured.map((component, index) => <motion.div key={component.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.07 }}><ComponentCard component={component} /></motion.div>)}</div>
      </section>

      <section className="category-section page-width">
        <div className="category-heading"><div><span className="eyebrow">FIND YOUR BUILDING BLOCK</span><h2>Start with a feeling.</h2></div><span className="category-total"><Layers3 size={14} /> {categories.length} collections <i /></span></div>
        <div className="category-grid">{categories.map((category, index) => <Link className="category-card" to={`/components?category=${encodeURIComponent(category.name)}`} key={category.name}><span className="category-card-top"><span className={`category-index category-index-${index}`}>0{index + 1}</span><ArrowUpRight size={14} /></span><span className="category-name">{category.name}</span><span className="category-description">{categoryDescriptions[category.name]}</span><span className="category-card-bottom"><span>{category.count.toString().padStart(2, "0")} components</span><span>Explore</span></span></Link>)}</div>
      </section>

      <section className="home-section recent-section page-width">
        <div className="section-heading"><div><span className="eyebrow">FRESH FROM THE STUDIO</span><h2>Just added, just right.</h2></div><p>New ideas for whatever you’re making<br />next. Freshly polished and ready to go.</p><Link to="/components" className="section-arrow-link">Browse the library <ArrowRight size={15} /></Link></div>
        <div className="component-grid">{recent.map((component) => <ComponentCard component={component} key={component.slug} />)}</div>
      </section>

      <section className="home-promo page-width"><div className="promo-orb" /><div className="promo-copy"><span className="eyebrow"><Sparkles size={12} /> LESS STARTING FROM ZERO</span><h2>Your next great idea<br />deserves a head start.</h2><p>Browse complete starting points, remix the good bits,<br />and get to the fun part sooner.</p><Link to="/templates" className="button-primary">Find your starting point <ArrowRight size={15} /></Link></div><div className="promo-preview"><div className="promo-preview-chrome"><span>northstar.studio</span><span><i /><i /><i /></span></div><div className="promo-preview-content"><span className="demo-eyebrow">NOT ANOTHER WORKSPACE</span><span className="promo-preview-title">Work, with<br /><em>a little more</em> room.</span><span className="promo-preview-link">Discover the difference <ArrowUpRight size={12} /></span><div className="promo-color-swatches"><i /><i /><i /><i /><span>+ design system</span></div></div></div><span className="promo-index">01 — {String(templates.length).padStart(2, "0")}<br /><small>STARTER TEMPLATES</small></span></section>

      <section className="home-endnote page-width"><span>GOOD WORK STARTS SOMEWHERE.</span><span>WE THINK HERE IS A PRETTY GOOD PLACE. <ArrowUpRight size={13} /></span></section>
    </main>
  );
}
