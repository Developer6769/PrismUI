import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Bell, Check, ChevronDown, ChevronRight, CircleHelp,
  Folder, LayoutDashboard, Menu, MoreHorizontal, Search, Settings, ShieldCheck, Sparkles, UsersRound, X,
} from "lucide-react";

interface ComponentDemoProps {
  kind: string;
  accent?: string;
  radius?: number;
  light?: boolean;
  compact?: boolean;
  variation?: string;
}

const chartLinePath = "M0 122 C32 112 50 78 82 88 S130 124 168 96 S215 36 252 58 S310 111 345 74 S405 35 480 22";
const chartAreaPath = `${chartLinePath} L480 150 L0 150Z`;

export default function ComponentDemo({
  kind, accent = "#a78bfa", radius = 12, light = false, compact = false, variation = "Default",
}: ComponentDemoProps) {
  const shouldReduceMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const autoStepRef = useRef(0);
  const isInView = useInView(stageRef, { once: false, amount: 0.2 });
  const [autoStep, setAutoStep] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const [active, setActive] = useState(0);
  const [ratingValue, setRatingValue] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [enabled, setEnabled] = useState(true);
  const [notice, setNotice] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [workspace, setWorkspace] = useState("Northstar Studio");
  const [commandQuery, setCommandQuery] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [nameValue, setNameValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [validationValue, setValidationValue] = useState("");
  const [rangeValue, setRangeValue] = useState(12);
  const [notes, setNotes] = useState("");
  const [dateValue, setDateValue] = useState("2026-12-18");
  const [menuOpen, setMenuOpen] = useState(false);
  const style = { "--demo-accent": accent, "--demo-radius": `${radius}px` } as CSSProperties;
  const progressValues = [43, 68, 88];
  const statData: { label: string; values: string[]; change: string }[] = [
    { label: "TOTAL REVENUE", values: ["$46,120", "$48,294", "$51,038"], change: "↗ 12.8%" },
    { label: "ACTIVE PROJECTS", values: ["22", "24", "26"], change: "↗ 4 this month" },
    { label: "TEAM MEMBERS", values: ["07", "08", "09"], change: "↗ 2 new" },
  ];
  const testimonials = [
    { quote: "The first tool that feels like it was made for how our team actually thinks.", name: "Jordan Miller", title: "Design lead, Common Ground", initials: "JM", avatar: "avatar-lilac" },
    { quote: "We finally have the space to focus on the work that matters.", name: "Avery Kim", title: "Founder, Northstar", initials: "AK", avatar: "avatar-orange" },
    { quote: "Thoughtful details make the whole team feel right at home.", name: "Sam Lee", title: "Product designer, Fieldwork", initials: "SL", avatar: "avatar-blue" },
  ];

  useEffect(() => {
    if (!isInView || shouldReduceMotion || userInteracted) return;
    const interval = window.setInterval(() => {
      const step = (autoStepRef.current + 1) % 3;
      autoStepRef.current = step;
      setAutoStep(step);

      switch (kind) {
        case "button":
        case "animated-button":
        case "card":
        case "login":
        case "signup":
        case "upload":
        case "hero":
        case "pricing":
        case "newsletter":
        case "empty-state":
          setSubmitted(step === 2);
          setActive(step % 2);
          break;
        case "input":
          break;
        case "select":
          setWorkspace(["Northstar Studio", "Common Ground", "Fieldwork Studio"][step]);
          break;
        case "search":
          break;
        case "checkbox":
        case "toggle":
          setEnabled(step % 2 === 0);
          break;
        case "radio":
          setActive(step);
          break;
        case "rating":
          setRatingValue([5, 3, 4][step]);
          break;
        case "range":
          setRangeValue([5, 12, 20][step]);
          break;
        case "textarea":
          break;
        case "date":
          setDateValue(["2026-12-18", "2026-12-22", "2026-12-29"][step]);
          break;
        case "contact-form":
          setSubmitted(step === 2);
          break;
        case "validation":
          break;
        case "sidebar":
        case "tabs":
        case "stepper":
        case "footer":
        case "navbar":
          setActive(step);
          break;
        case "pagination":
        case "bottom-nav":
          setActive(step);
          break;
        case "modal":
        case "dialog":
          setSubmitted(step === 2);
          break;
        case "dropdown":
          setMenuOpen(step === 1);
          break;
        case "toast":
        case "alert":
        case "notifications":
          setNotice(step !== 1);
          break;
        case "accordion":
        case "faq":
          setActive(step % 2);
          break;
        case "command-menu":
          setActive(0);
          break;
        case "timeline":
        case "kanban":
          setActive(step);
          break;
        default:
          break;
      }
    }, 2200);
    return () => window.clearInterval(interval);
  }, [isInView, kind, shouldReduceMotion, userInteracted]);

  useEffect(() => {
    if (!isInView || shouldReduceMotion || userInteracted) return;
    const timeouts: number[] = [];
    const intervals: number[] = [];
    const typeText = (value: string, setValue: (value: string) => void, delay = 0, onComplete?: () => void) => {
      const start = () => {
        let length = 0;
        const timer = window.setInterval(() => {
          length += 1;
          setValue(value.slice(0, length));
          if (length >= value.length) {
            window.clearInterval(timer);
            onComplete?.();
          }
        }, 55);
        intervals.push(timer);
      };
      setValue("");
      if (delay) timeouts.push(window.setTimeout(start, delay));
      else start();
    };

    switch (kind) {
      case "input":
        if (autoStep === 0) setInputValue("");
        if (autoStep === 1) typeText("alex@example.com", setInputValue);
        break;
      case "login":
      case "signup":
        if (autoStep === 0) {
          setNameValue("");
          setInputValue("");
          setPasswordValue("");
        }
        if (autoStep === 1) {
          if (kind === "signup") typeText("Alex Morgan", setNameValue);
          typeText("alex@example.com", setInputValue, kind === "signup" ? 280 : 0);
          typeText("prismdemo", setPasswordValue, kind === "signup" ? 620 : 320);
        }
        break;
      case "search":
        if (autoStep === 0) {
          setInputValue("");
          setSubmitted(false);
        }
        if (autoStep === 1) typeText("brand identity", setInputValue, 0, () => setSubmitted(true));
        break;
      case "textarea":
        if (autoStep === 0) setNotes("");
        if (autoStep === 1) typeText("Initial concept is ready for review.", setNotes);
        break;
      case "contact-form":
        if (autoStep === 0) {
          setInputValue("");
          setNotes("");
        }
        if (autoStep === 1) {
          typeText("alex@example.com", setInputValue);
          typeText("Tell me more about this project.", setNotes, 280);
        }
        break;
      case "validation":
        if (autoStep === 0) {
          setValidationValue("");
          setActive(0);
        }
        if (autoStep === 1) {
          setActive(1);
          typeText("alex@example.com", setValidationValue, 0, () => setActive(2));
        }
        break;
      case "newsletter":
        if (autoStep === 0) setNewsletterEmail("");
        if (autoStep === 1) typeText("alex@example.com", setNewsletterEmail);
        break;
      case "command-menu":
        if (autoStep === 0) {
          setCommandQuery("");
          setSubmitted(false);
        }
        if (autoStep === 1) typeText("invite", setCommandQuery, 0, () => setSubmitted(true));
        if (autoStep === 2) typeText("settings", setCommandQuery, 0, () => setSubmitted(true));
        break;
      default:
        break;
    }

    return () => {
      timeouts.forEach(window.clearTimeout);
      intervals.forEach(window.clearInterval);
    };
  }, [autoStep, isInView, kind, shouldReduceMotion, userInteracted]);

  function button(label = "Get started", icon = true) {
    return <button className="demo-button" onClick={() => setSubmitted(!submitted)}>{submitted ? "You're all set" : label}{icon && <ArrowUpRight size={15} />}</button>;
  }

  function tinyAvatar(initials: string, extraClass = "") {
    return <span className={`demo-avatar ${extraClass}`}>{initials}</span>;
  }

  const content = (() => {
    switch (kind) {
      case "button":
      case "animated-button":
        return <div className="demo-stack demo-button-row">{button()}<button className="demo-button secondary" onClick={() => setActive(active === 0 ? 1 : 0)}>{active ? "Components ready" : "Explore components"} <ArrowRight size={15} /></button><details className="demo-dropdown demo-icon-dropdown"><summary className="demo-icon-button" aria-label="More actions"><MoreHorizontal size={17} /></summary><div className="demo-dropdown-menu"><button onClick={() => setSubmitted(true)}>Copy link</button><button onClick={() => setActive(active + 1)}>Add to workspace</button></div></details></div>;
      case "badge":
        return <div className="demo-stack demo-button-row"><span className="demo-badge"><span />All systems operational</span><span className={`demo-badge purple ${autoStep === 1 ? "demo-highlight" : ""}`}>New release</span><span className="demo-badge neutral">Draft</span></div>;
      case "avatar":
        return <div className="demo-avatar-stack">{tinyAvatar("JM", `avatar-lilac ${autoStep === 1 ? "demo-highlight" : ""}`)}{tinyAvatar("AK", `avatar-orange ${autoStep === 2 ? "demo-highlight" : ""}`)}{tinyAvatar("SL", `avatar-blue ${autoStep === 0 ? "demo-highlight" : ""}`)}{tinyAvatar("+3", "avatar-more")}</div>;
      case "card":
        return <article className="demo-card"><div className="demo-card-top"><span className="demo-eyebrow">YOUR WORKSPACE</span><details className="demo-dropdown demo-icon-dropdown"><summary className="demo-icon-button" aria-label="More workspace actions"><MoreHorizontal size={16} /></summary><div className="demo-dropdown-menu"><button onClick={() => setActive(active + 1)}>Duplicate workspace</button><button onClick={() => setSubmitted(true)}>Share workspace</button></div></details></div><h3>Make room for good work.</h3><p>Everything your team needs, in one thoughtful place.</p><button className="demo-text-link" onClick={() => setActive(active === 0 ? 1 : 0)}>{active ? "Workspace opened" : "Explore workspace"} <ArrowRight size={14} /></button></article>;
      case "input":
        return <label className="demo-field"><span>Email address</span><input type="email" value={inputValue} onChange={(event) => setInputValue(event.target.value)} placeholder="you@company.com" /><small>We’ll only use this to send your receipt.</small></label>;
      case "divider":
        return <div className="demo-divider"><span>PERSONAL DETAILS</span><i /></div>;
      case "select":
        return <label className="demo-select"><span>Workspace</span><select value={workspace} onChange={(event) => setWorkspace(event.target.value)}><option>Northstar Studio</option><option>Common Ground</option><option>Fieldwork Studio</option></select></label>;
      case "login":
      case "signup":
        return <form className="demo-auth" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><span className="demo-mark"><Sparkles size={17} /></span><h3>{kind === "login" ? "Welcome back" : "Create your account"}</h3><p>{kind === "login" ? "Sign in to pick up where you left off." : "Start building something wonderful."}</p>{kind === "signup" && <input value={nameValue} onChange={(event) => setNameValue(event.target.value)} placeholder="Full name" /> }<input type="email" value={inputValue} onChange={(event) => setInputValue(event.target.value)} placeholder="Work email" required /><input type="password" value={passwordValue} onChange={(event) => setPasswordValue(event.target.value)} placeholder="Password" required /><button className="demo-button" type="submit">{submitted ? "You're signed in" : kind === "login" ? "Sign in" : "Create account"} <ArrowRight size={15} /></button><small>By continuing, you agree to our Terms of Service.</small></form>;
      case "search":
        return <label className="demo-search"><Search size={17} /><input value={inputValue} placeholder="Search anything..." onChange={(event) => { setInputValue(event.target.value); setSubmitted(event.target.value.length > 0); }} />{submitted && <span className="demo-search-result">Press enter to search</span>}</label>;
      case "checkbox":
        return <div className="demo-pref-list"><label className="demo-check"><input type="checkbox" checked={enabled} onChange={(event) => setEnabled(event.target.checked)} /><span className="demo-checkbox-ui"><Check size={12} /></span><span>Product updates<small>News, releases, and a little inspiration.</small></span></label><label className="demo-check"><input type="checkbox" /><span className="demo-checkbox-ui"><Check size={12} /></span><span>Team activity<small>When something changes in your workspace.</small></span></label></div>;
      case "toggle":
        return <div className="demo-toggle-row"><div><strong>Weekly digest</strong><small>A thoughtful summary, every Monday.</small></div><button role="switch" aria-checked={enabled} className={`demo-switch ${enabled ? "on" : ""}`} onClick={() => setEnabled(!enabled)}><span /></button></div>;
      case "radio":
        return <div className="demo-radio-list"><span>Plan cadence</span>{["Monthly", "Quarterly", "Yearly"].map((item, index) => <label key={item} className={active === index ? "selected" : ""}><input type="radio" name="plan" checked={active === index} onChange={() => setActive(index)} /><span>{item}</span>{index === 2 && <small>Save 20%</small>}</label>)}</div>;
      case "range":
        return <div className="demo-range"><div><strong>Team size</strong><span>{rangeValue} people</span></div><input type="range" min="2" max="24" value={rangeValue} onChange={(event) => setRangeValue(Number(event.target.value))} aria-label="Team size" /><div className="demo-range-labels"><span>2</span><span>24</span></div></div>;
      case "upload":
        return <button className="demo-upload" onClick={() => setSubmitted(!submitted)}><span className="demo-upload-icon"><ArrowUpRight size={15} /></span><strong>{submitted ? "brand-assets.zip" : "Drop files here"}</strong><small>{submitted ? "2.4 MB · Ready to upload" : "or click to browse"}</small></button>;
      case "textarea":
        return <label className="demo-textarea"><span>Project notes</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="What should the team know?" rows={4} /><small>Share context with everyone on the project.</small></label>;
      case "date":
        return <label className="demo-date"><span>Due date</span><input type="date" value={dateValue} onChange={(event) => setDateValue(event.target.value)} /></label>;
      case "validation":
        return <label className="demo-validation"><span>Email address</span><input type="email" value={validationValue} onChange={(event) => { setValidationValue(event.target.value); setActive(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(event.target.value) ? 2 : 1); }} aria-invalid={active !== 2} /><small>{active === 2 ? "Email address looks good." : "Please enter a complete email address."}</small></label>;
      case "rating":
        return <div className="demo-rating"><span className="demo-eyebrow">HOW WAS YOUR EXPERIENCE?</span><div role="group" aria-label="Rate your experience" onMouseLeave={() => setHoveredRating(0)}>{[1, 2, 3, 4, 5].map((rating) => <button type="button" key={rating} className={rating <= (hoveredRating || ratingValue) ? "selected" : ""} onMouseEnter={() => setHoveredRating(rating)} onFocus={() => setHoveredRating(rating)} onBlur={() => setHoveredRating(0)} onClick={() => { setRatingValue(rating); setHoveredRating(0); }} aria-pressed={rating === ratingValue} aria-label={`${rating} star${rating === 1 ? "" : "s"}`}>★</button>)}</div><small>{hoveredRating ? `Previewing ${hoveredRating} star${hoveredRating === 1 ? "" : "s"}` : `Your rating: ${ratingValue} stars`}</small></div>;
      case "contact-form":
        return <form className="demo-contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><span className="demo-eyebrow">WE’RE HERE TO HELP</span><strong>{submitted ? "Thanks for reaching out." : "Send us a note."}</strong><label>Your email<input type="email" value={inputValue} onChange={(event) => setInputValue(event.target.value)} required placeholder="you@company.com" /></label><label>Message<textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={3} required placeholder="How can we help?" /></label><button className="demo-button" type="submit">{submitted ? "Message sent" : "Send message"} <ArrowRight size={14} /></button></form>;
      case "navbar":
        return <nav className="demo-navbar" aria-label="Primary navigation">
          <a href="/" className="demo-brand" onClick={(event) => event.preventDefault()}>Prism<span>®</span></a>
          <div className={`demo-navbar-links ${menuOpen ? "open" : ""}`} id="demo-navbar-links">
            {["Work", "About", "Journal"].map((item, index) => <a key={item} href={`/${item.toLowerCase()}`} className={active === index ? "selected" : ""} aria-current={active === index ? "page" : undefined} onClick={(event) => { event.preventDefault(); setActive(index); setMenuOpen(false); }}>{item}</a>)}
            <button type="button" className="demo-button small demo-navbar-mobile-cta" onClick={() => setSubmitted(!submitted)}>{submitted ? "Talk soon" : "Let’s talk"} <ArrowUpRight size={13} /></button>
          </div>
          <button type="button" className="demo-navbar-toggle" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="demo-navbar-links" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={15} /> : <Menu size={15} />}</button>
          <button type="button" className="demo-button small demo-navbar-cta" onClick={() => setSubmitted(!submitted)}>{submitted ? "Talk soon" : "Let’s talk"} <ArrowUpRight size={13} /></button>
        </nav>;
      case "sidebar":
        return <div className="demo-sidebar"><a className="demo-brand"><span className="demo-brand-icon">P</span> Prism</a>{[["Overview", LayoutDashboard], ["Projects", Folder], ["Notifications", Bell], ["Settings", Settings]].map(([label, Icon], index) => <button key={String(label)} className={`demo-side-link ${active === index ? "selected" : ""}`} onClick={() => setActive(index)}><Icon size={15} />{String(label)}{label === "Projects" && <span>8</span>}</button>)}</div>;
      case "breadcrumb":
        return <nav className="demo-breadcrumb"><a className={autoStep === 1 ? "demo-highlight" : ""}>Workspace</a><ChevronRight size={14} /><a className={autoStep === 2 ? "demo-highlight" : ""}>Projects</a><ChevronRight size={14} /><strong>Website refresh</strong></nav>;
      case "tabs":
        return <div className="demo-tabs-wrap"><div className="demo-tabs">{["Overview", "Activity", "Settings"].map((item, index) => <button key={item} className={active === index ? "current" : ""} onClick={() => setActive(index)}>{item}{item === "Activity" && <span>4</span>}</button>)}</div><div key={active} className="demo-tab-content"><span className="demo-eyebrow">{["YOUR OVERVIEW", "LATEST ACTIVITY", "PREFERENCES"][active]}</span><p>{["Everything is in its right place.", "Avery made a few updates just now.", "Make this space feel like yours."][active]}</p></div></div>;
      case "pagination":
        return <nav className="demo-pagination"><button onClick={() => setActive(Math.max(active - 1, 0))} aria-label="Previous page">←</button>{[1, 2, 3].map((number, index) => <button key={number} className={active === index ? "current" : ""} onClick={() => setActive(index)}>{number}</button>)}<span>…</span><button onClick={() => setActive(4)} className={active === 4 ? "current" : ""}>8</button><button onClick={() => setActive(Math.min(active + 1, 4))} aria-label="Next page">→</button></nav>;
      case "stepper":
        return <ol className="demo-stepper">{["Details", "Review", "Finish"].map((item, index) => <li key={item} className={index <= active ? "done" : ""} onClick={() => setActive(index)}><span>{index < active ? <Check size={11} /> : index + 1}</span><strong>{item}</strong></li>)}</ol>;
      case "bottom-nav":
        return <nav className="demo-bottom-nav">{[["Overview", LayoutDashboard], ["Projects", Folder], ["Updates", Bell], ["Settings", Settings]].map(([label, Icon], index) => <button key={String(label)} className={active === index ? "selected" : ""} onClick={() => setActive(index)}><Icon size={15} /><span>{String(label)}</span></button>)}</nav>;
      case "modal":
      case "dialog":
        return <div className="demo-dialog-wrap"><div className={`demo-dialog ${submitted ? "is-complete" : ""}`}><span className="demo-mark"><CircleHelp size={17} /></span><span className="demo-eyebrow">{submitted ? "ACTION COMPLETE" : kind === "modal" ? "QUICK NOTE" : "ARE YOU SURE?"}</span><h3 key={submitted ? "heading-complete" : "heading-prompt"}>{submitted ? kind === "modal" ? "Note saved." : "Member removed." : kind === "modal" ? "A thought worth keeping." : "Remove this member?"}</h3><p key={submitted ? "copy-complete" : "copy-prompt"}>{submitted ? "Everything is up to date." : kind === "modal" ? "Capture a small idea before it gets away." : "They’ll lose access to this workspace and its projects."}</p><div className="demo-dialog-actions"><button className="demo-button secondary" onClick={() => setSubmitted(false)}>Cancel</button><button className={`demo-button ${kind === "dialog" ? "danger" : ""}`} onClick={() => setSubmitted(true)}>{submitted ? "Done" : kind === "modal" ? "Save note" : "Remove member"}</button></div></div></div>;
      case "dropdown":
        return <details className="demo-dropdown" open={menuOpen} onToggle={(event) => setMenuOpen(event.currentTarget.open)}><summary>More actions <ChevronDown size={14} /></summary><div className="demo-dropdown-menu"><button onClick={() => setSubmitted(true)}>Duplicate project</button><button onClick={() => setSubmitted(true)}>Share with team</button><button onClick={() => setSubmitted(true)}>Move to archive</button></div></details>;
      case "tooltip":
        return <button className={`demo-tooltip-trigger ${autoStep === 1 ? "simulated-hover" : ""}`}>A little more context <CircleHelp size={16} /><span className="demo-tooltip">Your changes are saved automatically.</span></button>;
      case "toast":
        return notice ? <div className="demo-toast"><span className="demo-toast-check"><Check size={15} /></span><span><strong>Changes saved</strong><small>Your work is up to date.</small></span><button onClick={() => setNotice(false)} aria-label="Dismiss notification">×</button></div> : <button className="demo-button secondary" onClick={() => setNotice(true)}>Show notification <Bell size={14} /></button>;
      case "alert":
        return notice ? <div className="demo-alert"><span className="demo-alert-icon"><Bell size={14} /></span><span><strong>Maintenance window</strong><small>We’ll be making improvements Sunday at 02:00.</small></span><button onClick={() => setNotice(false)} aria-label="Dismiss alert">×</button></div> : <button className="demo-button secondary" onClick={() => setNotice(true)}>Show alert <Bell size={14} /></button>;
      case "accordion":
        return <div className="demo-accordion"><details open={active === 0}><summary onClick={(event) => { event.preventDefault(); setActive(active === 0 ? 2 : 0); }}>Can I customize the components?<ChevronDown size={14} /></summary><p>Absolutely. Every component is a starting point for your own design system.</p></details><details open={active === 1}><summary onClick={(event) => { event.preventDefault(); setActive(active === 1 ? 2 : 1); }}>Do I need extra dependencies?<ChevronDown size={14} /></summary><p>No, the examples use familiar React and CSS patterns.</p></details></div>;
      case "command-menu":
        return <div className="demo-command-menu"><div><Search size={15} /><input aria-label="Search commands" value={commandQuery} placeholder="Search commands..." onChange={(event) => setCommandQuery(event.target.value)} /><kbd>ESC</kbd></div><span className="demo-eyebrow">SUGGESTED</span>{["Create a project", "Invite a teammate", "Open settings"].filter((item) => !commandQuery || item.toLowerCase().includes(commandQuery.toLowerCase())).map((item, index) => <button key={item} className={index === active ? "selected" : ""} onClick={() => { setActive(index); setSubmitted(true); }}>{item.startsWith("Create") ? <Folder size={14} /> : item.startsWith("Invite") ? <UsersRound size={14} /> : <Settings size={14} />}{item}<span>↵</span></button>)}{submitted && <small>Command selected</small>}</div>;
      case "hero":
        return <div className="demo-hero"><span className="demo-eyebrow"><span className="demo-live-dot" /> A BETTER WAY TO WORK</span><h2>Make good work<br /><em>feel effortless.</em></h2><p>A thoughtful workspace for people building what’s next.</p>{button("Find your flow")}</div>;
      case "pricing":
        return <article className="demo-pricing"><span className="demo-eyebrow">STUDIO</span><p className="demo-price">$24 <small>/ seat / month</small></p><p>Room to do your best work, together.</p>{button(submitted ? "You’re on the list" : "Start your free trial", false)}<ul><li><Check size={14} /> Unlimited projects</li><li><Check size={14} /> Shared team library</li><li><Check size={14} /> Thoughtful support</li></ul></article>;
      case "testimonial":
        return <figure className="demo-quote"><span className="demo-quote-mark">“</span><blockquote key={autoStep}>{testimonials[autoStep].quote}</blockquote><figcaption>{tinyAvatar(testimonials[autoStep].initials, testimonials[autoStep].avatar)}<span key={autoStep}><strong>{testimonials[autoStep].name}</strong><small>{testimonials[autoStep].title}</small></span></figcaption></figure>;
      case "features":
        return <div className="demo-feature-grid">{[
          { number: "01", icon: <LayoutDashboard size={15} />, title: "Less busywork", copy: "Give important work more room to breathe.", tag: "MADE FOR FOCUS" },
          { number: "02", icon: <UsersRound size={15} />, title: "Better together", copy: "Bring people into the same conversation.", tag: "BUILT FOR TEAMS" },
          { number: "03", icon: <ShieldCheck size={15} />, title: "Made to last", copy: "A reliable foundation that grows with you.", tag: "READY TO GROW" },
        ].map(({ number, icon, title, copy, tag }, index) => <article key={number} className={autoStep === index ? "demo-highlight" : ""}><div className="demo-feature-head"><span className="demo-feature-icon">{icon}</span><span className="demo-feature-number">{number} / 03</span></div><h3>{title}</h3><p>{copy}</p><span className="demo-feature-tag"><i />{tag}</span></article>)}</div>;
      case "footer":
        return <footer className="demo-footer"><div><a className="demo-brand">Prism<span>®</span></a><p>Good work deserves a good home.</p></div><nav>{["About", "Privacy", "Contact"].map((item, index) => <button key={item} className={active === index ? "selected" : ""} onClick={() => setActive(index)}>{item}</button>)}</nav><span className="demo-eyebrow">© 2025 PRISM STUDIO</span></footer>;
      case "logos":
        return <div className="demo-logo-cloud">{["NORTHSTAR", "Common", "APERTURE", "Fieldwork", "MONO"].map((item, index) => <span key={item} className={`${index === 1 || index === 3 ? "serif-logo " : ""}${autoStep === index % 3 ? "demo-highlight" : ""}`}>{item}</span>)}</div>;
      case "faq":
        return <div className="demo-faq"><span className="demo-eyebrow">GOOD TO KNOW</span><h3>A few things you might be wondering.</h3><details open={active === 0}><summary onClick={(event) => { event.preventDefault(); setActive(active === 0 ? 2 : 0); }}>How do I get started?<ChevronDown size={13} /></summary><p>Choose a component, preview it, and adapt the code.</p></details><details open={active === 1}><summary onClick={(event) => { event.preventDefault(); setActive(active === 1 ? 2 : 1); }}>Can I use these in my project?<ChevronDown size={13} /></summary><p>Yes. Copy the code and tailor it to your needs.</p></details></div>;
      case "newsletter":
        return <form className="demo-newsletter" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}><span className="demo-eyebrow">A NOTE NOW AND THEN</span><strong>{submitted ? "You're on the list." : "Good ideas, delivered gently."}</strong><p>Occasional updates, always worth opening.</p><div><input type="email" value={newsletterEmail} onChange={(event) => setNewsletterEmail(event.target.value)} placeholder="Email address" aria-label="Email address" required /><button type="submit">{submitted ? <Check size={14} /> : <ArrowRight size={14} />}</button></div></form>;
      case "stats":
        return <div className="demo-stats">{statData.map(({ label, values, change }, index) => <article className={`demo-stat ${autoStep === index ? "demo-highlight" : ""}`} key={label}><span className="demo-eyebrow">{label}</span><strong key={autoStep}>{values[autoStep]}</strong><small><span>{change.split(" ")[0]}</span> {change.split(" ").slice(1).join(" ")}</small></article>)}</div>;
      case "chart":
        return <article className="demo-chart"><div className="demo-card-top"><span><span className="demo-eyebrow">REVENUE OVER TIME</span><strong key={autoStep}>{["$23,410", "$24,680", "$26,120"][autoStep]}</strong></span><span key={autoStep} className="demo-badge">↗ {["5.4%", "8.2%", "11.6%"][autoStep]}</span></div><svg viewBox="0 0 480 150" preserveAspectRatio="none" role="img" aria-label="Revenue fluctuating over time">
          <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={accent} stopOpacity=".24" /><stop offset="1" stopColor={accent} stopOpacity="0" /></linearGradient></defs>
          <g className="demo-chart-motion"><path d={chartAreaPath} fill="url(#chartFill)" /><path className="demo-chart-line" d={chartLinePath} fill="none" stroke={accent} strokeWidth="2.5" /></g>
        </svg><div className="demo-chart-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div></article>;
      case "activity":
        return <ol className="demo-activity"><li className={autoStep === 1 ? "demo-highlight" : ""}>{tinyAvatar("AK", "avatar-orange")}<span><strong>Avery added a comment</strong><small>Homepage refresh · 8 min ago</small></span><span className="demo-activity-dot" /></li><li className={autoStep === 2 ? "demo-highlight" : ""}>{tinyAvatar("SL", "avatar-blue")}<span><strong>New project created</strong><small>Brand exploration · 2 hours ago</small></span><span className="demo-activity-dot purple" /></li><li className={autoStep === 0 ? "demo-highlight" : ""}>{tinyAvatar("JM", "avatar-lilac")}<span><strong>Milestone completed</strong><small>Design handoff · Yesterday</small></span><span className="demo-activity-dot green" /></li></ol>;
      case "table":
        return <div className="demo-table-wrap"><table className="demo-table"><caption className="sr-only">Projects and their current status</caption><thead><tr><th scope="col">PROJECT</th><th scope="col">STATUS</th><th scope="col">UPDATED</th><th scope="col" aria-label="Actions" /></tr></thead><tbody><tr className={autoStep === 1 ? "demo-highlight" : ""}><td><span className="demo-project-icon">W</span>Website refresh</td><td><span className="demo-badge">In progress</span></td><td>2 min ago</td><td><MoreHorizontal size={15} /></td></tr><tr className={autoStep === 2 ? "demo-highlight" : ""}><td><span className="demo-project-icon purple">B</span>Brand exploration</td><td><span className="demo-badge purple">In review</span></td><td>Yesterday</td><td><MoreHorizontal size={15} /></td></tr></tbody></table></div>;
      case "progress":
        return <div className="demo-progress-list"><div><span><strong>Product launch</strong><small>{progressValues[autoStep]}%</small></span><i><b style={{ width: `${progressValues[autoStep]}%` }} /></i></div><div><span><strong>Brand system</strong><small>92%</small></span><i><b style={{ width: "92%" }} /></i></div><div><span><strong>Research</strong><small>43%</small></span><i><b style={{ width: "43%" }} /></i></div></div>;
      case "timeline":
        return <ol className="demo-timeline">{["Brief approved", "Concepts shared", "Final review"].map((item, index) => <li key={item} className={index <= active ? "complete" : ""}><span /><div><strong>{item}</strong><small>{index <= active ? ["Monday, 10:24 AM", "Wednesday, 3:10 PM", "Friday, 11:00 AM"][index] : "Coming up next"}</small></div></li>)}</ol>;
      case "kanban":
        return <div className="demo-kanban">{[["TO DO", "Outline project brief", "Review references"], ["IN PROGRESS", "Build first concept"], ["DONE", "Kickoff meeting"]].map(([column, ...tasks], columnIndex) => <section key={column} className={active === columnIndex ? "active-column" : ""}><span>{column}<small>{tasks.length}</small></span>{tasks.map((task, index) => <article key={task} className={active === columnIndex && index === 0 ? "demo-highlight" : ""}><i className={`kanban-dot dot-${index}`} />{task}<small>{index ? "Today" : "Avery M."}</small></article>)}</section>)}</div>;
      case "notifications":
        return <div className="demo-notifications"><div><strong>Notifications</strong><button onClick={() => setNotice(!notice)}>{notice ? "Mark all read" : "All caught up"}</button></div><article className={notice ? "unread" : ""}>{tinyAvatar("AK", "avatar-orange")}<span><strong>Avery mentioned you</strong><small>In Website refresh · 8 min ago</small></span></article><article>{tinyAvatar("SL", "avatar-blue")}<span><strong>A review is ready</strong><small>Brand exploration · 2 hours ago</small></span></article><article>{tinyAvatar("JM", "avatar-lilac")}<span><strong>Milestone completed</strong><small>Design handoff · Yesterday</small></span></article></div>;
      case "empty-state":
        return <div className="demo-empty-state"><span><Folder size={19} /></span><strong>{submitted ? "Your first project is ready." : "Nothing here just yet."}</strong><p>Start a project to bring your next good idea to life.</p><button className="demo-button" onClick={() => setSubmitted(true)}>{submitted ? "Project created" : "Create a project"} <ArrowRight size={14} /></button></div>;
      case "hover":
        return <article className="demo-hover-card"><span className="demo-eyebrow">A LITTLE INSPIRATION</span><h3>Make room for<br />the unexpected.</h3><span className="demo-text-link">Explore the collection <ArrowUpRight size={14} /></span></article>;
      case "loading":
        return <div className="demo-loading"><span className="demo-spinner" /><span>Finding your next idea...</span><span className="demo-loading-track"><i /></span></div>;
      case "gradient":
        return <div className="demo-gradient"><span className="demo-eyebrow">COLOR STUDY 01</span><strong>Quiet<br />confidence.</strong><span className="demo-gradient-meta">IRIS · 04 / 08</span></div>;
      case "background":
        return <div className="demo-ambient"><span className="demo-ambient-orb" /><span className="demo-eyebrow">A MOMENT OF CALM</span><strong>Take a breath.<br />Then make something.</strong><span className="demo-ambient-caption">A little space to think clearly.</span></div>;
      case "skeleton":
        return <div className="demo-skeleton"><span className="skeleton-avatar" /><div><i /><i /><i /></div></div>;
      case "marquee":
        return <div className="demo-marquee"><div><span>MAKE SOMETHING GOOD</span><i>✳</i><span>KEEP IT THOUGHTFUL</span><i>✳</i><span>MAKE SOMETHING GOOD</span><i>✳</i></div></div>;
      default:
        return <div className="demo-card"><p>Live component preview</p>{button()}</div>;
    }
  })();

  return <motion.div ref={stageRef} className={`demo-stage ${light ? "demo-light" : ""} ${compact ? "demo-compact" : ""} ${isInView && !shouldReduceMotion ? "demo-in-view" : ""} demo-auto-step-${autoStep} demo-variation-${variation.toLowerCase()}`} style={style} onPointerDownCapture={() => setUserInteracted(true)} onKeyDownCapture={() => setUserInteracted(true)} onFocusCapture={() => setUserInteracted(true)} initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.985 }} whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, ease: "easeOut" }}>{content}</motion.div>;
}
