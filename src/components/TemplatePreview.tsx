import { useEffect, useRef, useState, type FormEvent } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, LayoutDashboard, MoreHorizontal, Settings } from "lucide-react";

const pricingPlans: { name: string; description: string; monthly: string; yearly: string; perks: string[] }[] = [
  { name: "STARTER", description: "A good place to begin.", monthly: "$0", yearly: "$0", perks: ["Up to 3 projects", "A little breathing room", "The essentials, covered"] },
  { name: "STUDIO", description: "Room to do your best work.", monthly: "$24", yearly: "$19", perks: ["Unlimited projects", "Your team, together", "Thoughtful support"] },
  { name: "COLLECTIVE", description: "For the work that moves.", monthly: "$60", yearly: "$49", perks: ["Everything in Studio", "Growing team controls", "A real human, anytime"] },
];

export default function TemplatePreview({ kind }: { kind: string }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(previewRef, { once: false, amount: 0.1 });
  const shouldReduceMotion = useReducedMotion();
  const [submitted, setSubmitted] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [active, setActive] = useState("Overview");
  const [isSignUp, setIsSignUp] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [nameValue, setNameValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [passwordValue, setPasswordValue] = useState("");
  const [userInteracted, setUserInteracted] = useState(false);

  useEffect(() => {
    if (!isInView || shouldReduceMotion || userInteracted || (kind !== "auth" && kind !== "waitlist" && kind !== "mobile-app")) return;
    let step = 0;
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

    const interval = window.setInterval(() => {
      step = (step + 1) % 3;
      if (step === 0) {
        setSubmitted(false);
        setIsSignUp(false);
        setNameValue("");
        setEmailValue("");
        setPasswordValue("");
        return;
      }

      if (kind === "waitlist" || kind === "mobile-app") {
        setSubmitted(false);
        if (step === 1) typeText("alex@example.com", setEmailValue);
        else setSubmitted(true);
        return;
      }

      setSubmitted(false);
      setIsSignUp(step === 2);
      if (step === 1) {
        typeText("alex@example.com", setEmailValue);
        typeText("prismdemo", setPasswordValue, 280);
      } else {
        typeText("Alex Morgan", setNameValue);
        typeText("alex@example.com", setEmailValue, 180);
        typeText("prismdemo", setPasswordValue, 360, () => setSubmitted(true));
      }
    }, 2200);

    return () => {
      window.clearInterval(interval);
      timeouts.forEach((timer) => window.clearTimeout(timer));
      intervals.forEach((timer) => window.clearInterval(timer));
    };
  }, [isInView, kind, shouldReduceMotion, userInteracted]);

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (kind === "dashboard") return (
    <div className="template-live live-dashboard">
      <aside className="live-dash-sidebar"><a className="live-dash-brand"><span>P.</span> Prism</a><span className="live-dash-label">WORKSPACE</span>{[["Overview", LayoutDashboard], ["Projects", MoreHorizontal], ["Settings", Settings]].map(([label, Icon]) => <button key={String(label)} className={active === label ? "selected" : ""} onClick={() => setActive(String(label))}><Icon size={14} />{String(label)}</button>)}<div className="live-dash-user"><i>JM</i><span>Jordan Miller<small>Studio plan</small></span><ChevronDown size={13} /></div></aside>
      <div className="live-dash-main"><header><span>Workspace <ChevronRight size={12} /> <strong>{active}</strong></span><button aria-label="Notifications">◌</button></header><div className="live-dash-content"><div className="live-dash-title"><div><span className="live-dash-overline">TUESDAY, MAY 21, 2025</span><h2>Good morning, Jordan <span>✳</span></h2><p>Here’s what’s happening across your studio.</p></div><button>+ New project</button></div><div className="live-dash-metrics">{[["TOTAL REVENUE", "$48,294", "+12.8%"], ["ACTIVE PROJECTS", "24", "+4 this month"], ["TEAM MEMBERS", "08", "+2 new"]].map(([label, value, change]) => <article key={label}><span>{label}</span><strong>{value}</strong><small>↗ {change}</small></article>)}</div><div className="live-dash-lower"><article className="live-dash-chart"><div><span><b>Revenue</b><small>Last 6 months</small></span><button>This year⌄</button></div><strong>$24,680 <small>↗ 8.2%</small></strong><div className="live-dash-chart-svg"><svg viewBox="0 0 500 145" preserveAspectRatio="none" aria-label="Revenue trend"><path d="M0 119 C54 109 66 73 113 92 S160 98 201 70 S250 88 294 45 S353 65 392 39 S442 53 500 12" fill="none" stroke="#ad95dd" strokeWidth="3" /><path d="M0 119 C54 109 66 73 113 92 S160 98 201 70 S250 88 294 45 S353 65 392 39 S442 53 500 12 L500 145 L0 145Z" fill="url(#live-area)" /><defs><linearGradient id="live-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ad95dd" stopOpacity=".2" /><stop offset="1" stopColor="#ad95dd" stopOpacity="0" /></linearGradient></defs></svg></div><div className="live-dash-months"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span></div></article><article className="live-dash-activity"><div><b>Recent activity</b><button>View all <ArrowRight size={12} /></button></div>{[["AK", "Avery added a comment", "Homepage refresh · 8m ago"], ["SL", "New project created", "Brand exploration · 2h ago"], ["JM", "Milestone completed", "Design handoff · Yesterday"]].map(([initials, title, meta]) => <div className="live-activity-row" key={title}><i>{initials}</i><span>{title}<small>{meta}</small></span><span className="live-activity-dot" /></div>)}</article></div></div></div>
    </div>
  );

  if (kind === "landing") return (
    <div className="template-live live-landing"><header><a>northstar<span>.</span></a><nav><a href="#approach">Approach</a><a href="#stories">Stories</a><a href="#journal">Journal</a></nav><button onClick={() => setSubmitted(true)}>{submitted ? "We’ll be in touch" : "Let’s talk"} <ArrowUpRight size={13} /></button></header><section className="live-landing-hero"><span>INDEPENDENT DIGITAL STUDIO · EST. 2019</span><h2>Ideas that<br />find their <em>people.</em></h2><p>We make thoughtful things for a world that needs more of them. Strategy, design, and the good kind of details.</p><a href="#approach">Explore our work <ArrowRight size={14} /></a><span className="live-landing-count">01 — 04 <i /></span><small>SCROLL A LITTLE <ChevronDown size={12} /></small></section><section id="approach" className="live-landing-principles"><span>GOOD WORK, WELL MADE.</span><h3>Room for the ideas<br />that move us <em>forward.</em></h3><div>{[["01", "Stay curious", "A good question can change everything."], ["02", "Make with care", "Details are how the feeling gets through."], ["03", "Leave it better", "Good work should keep doing good."]].map(([num, title, copy]) => <article key={num}><span>{num}</span><b>{title}</b><p>{copy}</p></article>)}</div></section><footer id="stories"><span>HAVE SOMETHING GOOD IN MIND?</span><a href="mailto:hello@northstar.studio">Tell us about it ↗</a></footer></div>
  );

  if (kind === "auth") return (
    <div ref={previewRef} className="template-live live-auth" onPointerOverCapture={() => setUserInteracted(true)} onPointerDownCapture={() => setUserInteracted(true)} onKeyDownCapture={() => setUserInteracted(true)} onFocusCapture={() => setUserInteracted(true)}><section className="live-auth-art"><a>◈ &nbsp; SOMETHING GOOD</a><div><span className="live-auth-spark">✳</span><h2>A quieter place<br />to do your <em>best work.</em></h2><p>A little more space for the thoughts that matter and the people who make them happen.</p></div><span className="live-auth-foot">GOOD WORK, WELL MADE. &nbsp; © 2025</span></section><section className="live-auth-form-wrap"><form className="live-auth-form" onSubmit={submit}><span className="live-auth-form-mark">◈</span><h2>{submitted ? "You’re all set." : isSignUp ? "Create your account" : "Welcome back"}</h2><p>{submitted ? "Your workspace is ready when you are." : isSignUp ? "A good place to start something good." : "Let’s pick up right where you left off."}</p>{isSignUp && <label>Full name<input required autoComplete="name" value={nameValue} onChange={(event) => setNameValue(event.target.value)} placeholder="Jordan Miller" /></label>}<label>Email address<input required type="email" autoComplete="email" value={emailValue} onChange={(event) => setEmailValue(event.target.value)} placeholder="you@company.com" /></label><label>Password<span className="live-password-label"><input required type="password" autoComplete={isSignUp ? "new-password" : "current-password"} value={passwordValue} onChange={(event) => setPasswordValue(event.target.value)} placeholder="Enter your password" /><button type="button" onClick={() => setResetSent(true)}>{resetSent ? "Check your inbox" : "Forgot?"}</button></span></label><button className="live-auth-submit" type="submit">{submitted ? "Continue to workspace" : isSignUp ? "Create account" : "Sign in"} <ArrowRight size={14} /></button><div className="live-auth-divider"><span /> OR CONTINUE WITH <span /></div><button type="button" className="live-auth-google"><b>G</b> Continue with Google</button><small>{isSignUp ? "Already have an account?" : "New to Something Good?"} <button type="button" onClick={() => { setIsSignUp(!isSignUp); setSubmitted(false); setResetSent(false); setNameValue(""); setEmailValue(""); setPasswordValue(""); }}>{isSignUp ? "Sign in" : "Create an account"}</button></small></form><span className="live-auth-terms">By continuing, you agree to our Terms and Privacy Policy.</span></section></div>
  );

  if (kind === "portfolio") return (
    <div className="template-live live-portfolio"><header><a>Mara Studio</a><nav><a href="#work">Work</a><a href="#about">About</a><button>Get in touch</button></nav></header><section className="live-portfolio-hero"><span>INDEPENDENT DESIGN STUDIO · EST. 2018</span><h2>Objects, identities,<br />and spaces with <em>conviction.</em></h2></section><section id="work" className="live-portfolio-grid">{[["01", "Hinterland", "Identity & digital"], ["02", "Still Life", "Art direction"], ["03", "Common Form", "Objects & space"]].map(([num, title, type]) => <article key={title}><div><span>{num}</span><i /></div><h3>{title}</h3><p>{type}</p></article>)}</section></div>
  );

  if (kind === "commerce") return (
    <div className="template-live live-commerce">
      <header><a>fieldstore</a><nav><a href="#shop">Shop</a><a href="#journal">Journal</a><button>Bag <span>0</span></button></nav></header>
      <section className="live-commerce-catalog-head"><div><span>THE EVERYDAY COLLECTION · 2025</span><h2>Objects for daily rituals.</h2><p>Useful things, chosen to last.</p></div><button>Sort: Featured <ChevronDown size={13} /></button></section>
      <section id="shop" className="live-commerce-catalog">
        <aside><span>SHOP BY</span><button className="selected">All objects <small>12</small></button><button>Tableware <small>04</small></button><button>Textiles <small>03</small></button><button>Paper goods <small>05</small></button></aside>
        <div className="live-commerce-grid">{[["Stoneware Cup", "$38"], ["Linen Throw", "$84"], ["Field Notes", "$16"], ["Sunday Bowl", "$42"]].map(([name, price]) => <article key={name}><div><span>NEW</span><i /></div><h3>{name}</h3><p>{price}</p></article>)}</div>
      </section>
    </div>
  );

  if (kind === "editorial") return (
    <div className="template-live live-editorial"><header><a>The Sunday Edit</a><nav><a href="#stories">Stories</a><a href="#culture">Culture</a><button onClick={() => setSubmitted(true)}>{submitted ? "You’re subscribed" : "Subscribe"}</button></nav></header><section id="stories" className="live-editorial-grid"><article><span>PLACES · ISSUE 18</span><h2>A slower weekend<br /><em>by the water.</em></h2><p>Notes on a coastal town, good company, and learning to leave room in the itinerary.</p><a>Read the story <ArrowRight size={14} /></a></article><aside><span>FROM THE EDITORS</span>{["The shape of a good room", "Five things worth keeping", "A letter from Lisbon"].map((title, index) => <a key={title}><i>0{index + 1}</i><strong>{title}</strong><ArrowUpRight size={13} /></a>)}</aside></section></div>
  );

  if (kind === "waitlist") return (
    <div ref={previewRef} className="template-live live-waitlist" onPointerOverCapture={() => setUserInteracted(true)} onPointerDownCapture={() => setUserInteracted(true)} onKeyDownCapture={() => setUserInteracted(true)} onFocusCapture={() => setUserInteracted(true)}><div className="live-waitlist-glow" /><header><a>goodwork</a><span>PRIVATE BETA · 2025</span></header><section><span>COMING SOON</span><h2>Make more room for<br /><em>good work.</em></h2><p>A calmer place to plan, create, and share with the people who matter.</p><form onSubmit={submit}><input required type="email" value={emailValue} onChange={(event) => setEmailValue(event.target.value)} placeholder="you@company.com" aria-label="Email address" /><button type="submit">{submitted ? "You’re on the list" : "Join waitlist"} <ArrowRight size={14} /></button></form><small>{submitted ? "We’ll be in touch soon." : "No noise. Just one thoughtful update at launch."}</small></section></div>
  );

  if (kind === "event") return (
    <div className="template-live live-event">
      <header><a>FIELDNOTES<span> / SUMMIT 2026</span></a><nav><a href="#speakers">Speakers</a><a href="#schedule">Schedule</a><button onClick={() => setSubmitted(true)}>{submitted ? "You’re registered" : "Get tickets"} <ArrowUpRight size={13} /></button></nav></header>
      <section className="live-event-layout">
        <aside className="live-event-ticket"><span>SEPTEMBER 18—19</span><strong>Copenhagen<br />Denmark</strong><i>Two days for the people shaping what comes next.</i><button onClick={() => setSubmitted(true)}>{submitted ? "See you there" : "Save your seat"} <ArrowRight size={14} /></button><small>EARLY BIRD · FROM €180</small></aside>
        <section id="schedule" className="live-event-schedule"><header><span>ON THE PROGRAM</span><strong>Thursday · September 18</strong></header>{[["09:30", "A more human internet", "Mina Patel · Fieldwork"], ["11:00", "Making space for better ideas", "Jonas Berg · Common Ground"], ["14:15", "The things we build together", "Panel · Main stage"]].map(([time, title, speaker]) => <article key={time}><time>{time}</time><div><strong>{title}</strong><small>{speaker}</small></div><ArrowUpRight size={14} /></article>)}</section>
      </section>
      <section id="speakers" className="live-event-speakers"><span>PEOPLE TO THINK WITH</span><strong>Mina Patel&nbsp; · &nbsp;Jonas Berg&nbsp; · &nbsp;Avery Cole&nbsp; · &nbsp;Sam Rivera</strong></section>
    </div>
  );

  if (kind === "restaurant") return (
    <div className="template-live live-restaurant">
      <header><a>OLIVE <span>&</span> OAK</a><nav><a href="#menu">Our menu</a><a href="#story">Our story</a><button onClick={() => setSubmitted(true)}>{submitted ? "Request received" : "Reserve a table"} <ArrowUpRight size={13} /></button></nav></header>
      <section className="live-restaurant-board">
        <div className="live-restaurant-intro"><span>SEASONAL COOKING · COPENHAGEN</span><h2>From the<br />kitchen.</h2><p>Ingredients from nearby. A little fire. Plenty of time.</p><small>DINNER TUES—SUN · 17:00—23:00</small></div>
        <section id="menu" className="live-restaurant-menu"><header><span>TONIGHT’S MENU</span><span>À LA CARTE</span></header>{[["01", "Charred carrots", "Hazelnut · herbs · cultured cream", "$16"], ["02", "Roast chicken", "Lemon · garden greens · pan jus", "$29"], ["03", "Olive oil cake", "Stone fruit · crème fraîche", "$12"]].map(([number, dish, note, price]) => <article key={number}><span>{number}</span><div><strong>{dish}</strong><small>{note}</small></div><b>{price}</b></article>)}</section>
      </section>
      <footer className="live-restaurant-reservation"><span>A TABLE IS WAITING</span><strong>Make an evening of it.</strong><button onClick={() => setSubmitted(true)}>{submitted ? "Request received" : "Reserve a table"} <ArrowRight size={14} /></button></footer>
    </div>
  );

  if (kind === "course") return (
    <div className="template-live live-course">
      <header><a>COMMON SCHOOL</a><nav><a href="#curriculum">Curriculum</a><a href="#instructor">Instructor</a><button onClick={() => setSubmitted(true)}>{submitted ? "You’re enrolled" : "Enroll now"} <ArrowUpRight size={13} /></button></nav></header>
      <section className="live-course-workspace">
        <aside><span>COURSE CONTENTS</span><strong>Creative work</strong>{["Start with a question", "Make a small version", "Share and refine", "Build your practice"].map((lesson, index) => <button key={lesson} className={index === 0 ? "active" : ""}><i>0{index + 1}</i>{lesson}</button>)}<small>YOUR PROGRESS <b>1 OF 6</b></small><div><i /></div></aside>
        <article id="curriculum"><span>LESSON 01 · 12 MIN</span><h2>Make your next<br />big idea <em>happen.</em></h2><p>A practical course for moving from a spark to something real, one good step at a time.</p><div className="live-course-video"><button aria-label="Play lesson">▶</button><span>COMMON SCHOOL · THE PRACTICE OF CREATIVE WORK</span></div><footer><button>← Previous lesson</button><button onClick={() => setSubmitted(true)}>{submitted ? "Lesson complete" : "Mark complete →"}</button></footer></article>
      </section>
    </div>
  );

  if (kind === "product") return (
    <div className="template-live live-product">
      <header><a><span>◉</span> orbit</a><nav><a href="#features">Workspace</a><a href="#stories">Projects</a><button onClick={() => setSubmitted(true)}>{submitted ? "You’re on the list" : "Invite team"} <ArrowUpRight size={13} /></button></nav></header>
      <section className="live-product-dashboard">
        <aside><strong>YOUR WORKSPACE</strong><button className="active">Overview</button><button>My projects</button><button>Team updates</button><button>Shared files</button><small>3 PROJECTS ACTIVE</small></aside>
        <div><header><span>MONDAY, MAY 12</span><button>+ New project</button></header><h2>Good things are moving.</h2><p>Here’s the shape of your team’s week.</p><section className="live-product-metrics"><article><span>IN PROGRESS</span><strong>08</strong><small>Across 3 projects</small></article><article><span>COMPLETED</span><strong>24</strong><small>↑ 6 this week</small></article><article><span>TEAM FOCUS</span><strong>92%</strong><small>Looking good</small></article></section><section id="features" className="live-product-projects">{[["SPRING LAUNCH", "72%", "4 tasks left"], ["WEBSITE REFRESH", "48%", "8 tasks left"], ["BRAND SYSTEM", "96%", "Almost there"]].map(([name, progress, detail]) => <article key={name}><span>{name}<b>{progress}</b></span><i><em style={{ width: progress }} /></i><small>{detail}</small></article>)}</section></div>
      </section>
    </div>
  );

  if (kind === "mobile-app") return (
    <div ref={previewRef} className="template-live live-mobile-app" onPointerOverCapture={() => setUserInteracted(true)} onPointerDownCapture={() => setUserInteracted(true)} onKeyDownCapture={() => setUserInteracted(true)} onFocusCapture={() => setUserInteracted(true)}><header><a>◒ small hours</a><nav><a href="#rituals">Our approach</a><a href="#app">The app</a><button onClick={() => setSubmitted(true)}>{submitted ? "You’re on the list" : "Get the app"} <ArrowUpRight size={13} /></button></nav></header><section className="live-mobile-app-hero"><div><span>A LITTLE SPACE FOR YOU</span><h2>Find your<br /><em>own rhythm.</em></h2><p>Gentle routines for a fuller, calmer day. Start small and make the space your own.</p><form onSubmit={submit}><input required type="email" value={emailValue} onChange={(event) => setEmailValue(event.target.value)} placeholder="Email address" aria-label="Email address" /><button type="submit">{submitted ? "You’re on the list" : "Get early access"} <ArrowRight size={14} /></button></form><small>{submitted ? "We’ll let you know when Small Hours is ready." : "A soft start, with no pressure to keep up."}</small></div><aside id="app" className="live-app-phone"><div><span>9:41</span><i>•••</i></div><small>MONDAY · A FRESH START</small><strong>Take today<br />one breath<br />at a time.</strong><span className="live-app-mood">HOW ARE YOU FEELING? <b>✳</b></span><div className="live-app-task"><i>✓</i><span>Step outside<small>5 minutes is enough</small></span><ArrowRight size={13} /></div><div className="live-app-task"><i>○</i><span>Make a little room<small>Clear one small surface</small></span></div></aside></section><section id="rituals" className="live-mobile-app-rituals"><span>BUILT FOR REAL LIFE</span><strong>Small rituals. More room to be.</strong><div><article><b>01</b><span>Start where you are</span></article><article><b>02</b><span>Keep it gentle</span></article><article><b>03</b><span>Notice the difference</span></article></div></section></div>
  );

  if (kind === "nonprofit") return (
    <div className="template-live live-nonprofit"><header><a>GOOD GROUND <span>FUND</span></a><nav><a href="#impact">Our work</a><a href="#impact">Stories</a><button onClick={() => setSubmitted(true)}>{submitted ? "Thank you" : "Give today"} <ArrowUpRight size={13} /></button></nav></header><section className="live-nonprofit-hero"><div><span>GROWING CHANGE, TOGETHER</span><h2>Small gifts.<br /><em>Lasting roots.</em></h2><p>We back the neighbors building a brighter future, one block at a time.</p><a href="#impact">See what we’re growing <ArrowRight size={14} /></a></div><form className="live-donation-card" onSubmit={submit}><span>MAKE A DIFFERENCE</span><strong>{submitted ? "Your kindness takes root." : "Choose your gift"}</strong><p>Every contribution helps local ideas grow.</p><div>{["$25", "$50", "$100"].map((amount) => <button key={amount} type="button" className={active === amount || (active === "Overview" && amount === "$50") ? "selected" : ""} aria-pressed={active === amount || (active === "Overview" && amount === "$50")} onClick={() => setActive(amount)}>{amount}</button>)}</div><button className="live-donation-submit" type="submit">{submitted ? "Gift selected" : `Give ${active === "Overview" ? "$50" : active} today`} <ArrowRight size={14} /></button><small>Secure giving · Every amount matters</small></form></section><section id="impact" className="live-nonprofit-impact"><div><span>OUR IMPACT THIS YEAR</span><strong>$84,260</strong><small>72% of our community goal</small><i><b /></i></div>{[["18", "Neighborhood projects"], ["240", "Local volunteers"], ["6", "Communities supported"]].map(([value, label]) => <article key={value}><strong>{value}</strong><span>{label}</span></article>)}</section></div>
  );

  if (kind === "real-estate") return (
    <div className="template-live live-real-estate">
      <header><a>STILLWATER <span>HOMES</span></a><nav><a href="#homes">Find a home</a><a href="#approach">Our approach</a><button onClick={() => setSubmitted(true)}>{submitted ? "We’ll be in touch" : "Talk with an advisor"} <ArrowUpRight size={13} /></button></nav></header>
      <section className="live-real-estate-search"><div><span>YOUR NEXT CHAPTER STARTS HERE</span><h2>Find a place to land.</h2></div><div className="live-property-filters"><label>LOCATION<strong>Any neighborhood</strong></label><label>HOME TYPE<strong>All homes</strong></label><label>PRICE RANGE<strong>$300k — $900k</strong></label><button>Search homes <ArrowRight size={14} /></button></div></section>
      <section id="homes" className="live-real-estate-results"><header><div><span>CURATED FOR YOU</span><h3>Homes with room to grow</h3></div><button>Map view <ArrowUpRight size={13} /></button></header><div className="live-home-grid">{[["The Willow House", "North Shore", "$685,000"], ["Light over the water", "Harbor Point", "$540,000"], ["A little room to grow", "Old Town", "$790,000"]].map(([title, area, price], index) => <article key={title}><div className={`live-home-card-image image-${index}`}><span>{index === 0 ? "FEATURED" : "NEW LISTING"}</span><button aria-label="Save home">♡</button></div><strong>{title}</strong><small>{area} · {index + 2} bed · {index + 1} bath</small><b>{price}</b></article>)}</div>
      </section>
    </div>
  );

  if (kind === "wellness") return (
    <div className="template-live live-wellness">
      <header><a>STILL <span>WELLNESS</span></a><nav><a href="#classes">Classes</a><a href="#teachers">Our teachers</a><button onClick={() => setSubmitted(true)}>{submitted ? "See you soon" : "Book a class"} <ArrowUpRight size={13} /></button></nav></header>
      <section className="live-wellness-week"><div className="live-wellness-week-heading"><span>MOVE AT YOUR OWN PACE</span><h2>A week to feel better.</h2><p>Choose a class that meets you where you are.</p><div><button>←</button><strong>May 19 — 25</strong><button>→</button></div></div><div id="classes" className="live-wellness-schedule">{[["MON", "9:30", "Slow flow", "Mina", "All levels"], ["WED", "18:00", "Restore", "Jo", "All levels"], ["SAT", "10:00", "Open practice", "Sam", "Drop in"]].map(([day, time, name, teacher, level]) => <article key={day} className={active === day ? "selected" : ""}><span>{day}<small>{time}</small></span><div><strong>{name}</strong><small>{teacher} · {level}</small></div><button aria-pressed={active === day} onClick={() => { setActive(day); setSubmitted(true); }}>{submitted && active === day ? "Booked" : "Book"}</button></article>)}</div></section>
      <footer id="teachers" className="live-wellness-teachers"><span>MEET YOUR TEACHERS</span><strong>Mina · Jo · Sam</strong><p>Patient guides for every body and every beginning.</p></footer>
    </div>
  );

  return (
    <div className="template-live live-pricing"><header><a>common<span>ground</span></a><nav><a href="#plans">Plans</a><a href="#faq">FAQ</a><a href="#about">About</a></nav><button onClick={() => setSubmitted(true)}>{submitted ? "Welcome aboard!" : "Get started"} <ArrowUpRight size={13} /></button></header><section className="live-pricing-hero"><span>MADE FOR SMALL TEAMS</span><h2>Simple plans.<br />Serious <em>momentum.</em></h2><p>Everything you need to do your best work, without the complicated bits.</p><div className="live-billing-toggle"><button className={!yearly ? "selected" : ""} onClick={() => setYearly(false)}>Monthly</button><button className={yearly ? "selected" : ""} onClick={() => setYearly(true)}>Yearly <span>Save 20%</span></button></div></section><section id="plans" className="live-plan-grid">{pricingPlans.map((plan, index) => <article className={index === 1 ? "featured" : ""} key={plan.name}><span className="live-plan-name">{plan.name}</span>{index === 1 && <span className="live-plan-popular">A GOOD FIT</span>}<p>{plan.description}</p><strong>{yearly ? plan.yearly : plan.monthly}<small> / seat / month</small></strong><button onClick={() => setSubmitted(true)}>{submitted ? "You’re on the list" : index === 0 ? "Start for free" : "Try it for 14 days"} <ArrowRight size={13} /></button><ul>{plan.perks.map((perk) => <li key={perk}><Check size={13} /> {perk}</li>)}</ul></article>)}</section><section id="faq" className="live-faq"><span>GOOD QUESTIONS, HONEST ANSWERS</span><h3>A few things you might be wondering.</h3>{["Can I change my plan later?", "What happens after my trial?", "Can I cancel at any time?"].map((question, index) => <button key={question} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}><span>{question}<small>{openFaq === index ? "Absolutely. Change or cancel your plan whenever you need to." : ""}</small></span><ChevronDown size={15} className={openFaq === index ? "turned" : ""} /></button>)}</section></div>
  );
}
