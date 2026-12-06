import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Layers3, Search, Sparkles, WandSparkles } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { categories } from "../data/categories";
import { components } from "../data/components";
import { templates } from "../data/templates";
import { type ComponentCategory } from "../types/ComponentCategory";
import ComponentCard from "../components/library/ComponentCard";
import { Eyebrow } from "../components/ui/Eyebrow";
import { ButtonLink } from "../components/ui/ButtonLink";
import { container } from "../classes/container";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const categoryDescriptions: Record<ComponentCategory, string> = {
  Basic: "Everyday building blocks for polished interfaces.",
  Forms: "Thoughtful inputs that make getting things done easier.",
  Navigation: "Clear ways to find your place and move around.",
  Overlays: "Focused details, helpful prompts, and feedback.",
  Sections: "Complete content patterns for expressive pages.",
  Dashboard: "Useful views for metrics, work, and updates.",
  Animations: "A little motion to make interactions feel alive.",
};

function SectionHeading({ eyebrow, title, copy, to, linkLabel }: { eyebrow: string; title: React.ReactNode; copy: React.ReactNode; to: string; linkLabel: string }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-md">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">{title}</h2>
      </div>
      <p className="max-w-sm text-sm leading-6 text-muted">{copy}</p>
      <Link to={to} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent">{linkLabel} <ArrowRight size={15} /></Link>
    </div>
  );
}

function HeroShowcase() {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, scale: 0.97, x: 8 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.16 }}
    >
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(ellipse_at_60%_40%,rgb(167_139_250/0.18),transparent_65%)]" />
      <div className="mb-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">
        <span className="inline-flex items-center gap-2"><i className="size-1.5 rounded-full bg-emerald-400" /> Component spotlight</span>
        <span>Hero · Editorial</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111114] text-[#f1edf2] shadow-2xl shadow-black/40">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
          <div className="flex gap-1.5"><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /><i className="size-2.5 rounded-full bg-white/15" /></div>
          <span className="flex-1 text-center font-mono text-[11px] text-white/40">your-next-idea.com</span>
          <ArrowUpRight size={13} className="text-white/40" />
        </div>
        <div className="relative flex min-h-80 flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span className="font-serif text-lg text-white">common<em className="text-[#c4b0f5]">ground</em></span>
            <div className="flex items-center gap-4"><span className="hidden sm:inline">Our approach</span><span className="hidden sm:inline">Journal</span><span className="inline-flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1 text-white">Let’s talk <ArrowUpRight size={11} /></span></div>
          </div>
          <div className="my-8">
            <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[.14em] text-white/50"><i className="size-1.5 rounded-full bg-amber-300" /> Good ideas, grown together</span>
            <h2 className="mt-3 text-4xl font-medium leading-[1.02] tracking-tight sm:text-5xl">Make room<br />for <em className="font-serif font-normal text-[#c4b0f5]">what’s next.</em></h2>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">A little more space for the work that moves all of us forward.</p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#e7ddff] px-4 py-2 text-xs font-medium text-[#1a1720]">Discover our studio <ArrowRight size={13} /></span>
          </div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[.14em] text-white/35">
            <span>Independent by nature</span>
            <span className="inline-flex items-center gap-1">Scroll to explore <ArrowDownRight size={12} /></span>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 shadow-xl shadow-black/30 sm:right-[-1rem]">
        <span className="grid size-8 place-items-center rounded-lg bg-tint text-accent"><WandSparkles size={15} /></span>
        <span className="text-sm"><strong className="block font-medium text-fg">Hero — Editorial</strong><small className="text-xs text-muted">One of {components.length} carefully crafted pieces</small></span>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  useDocumentTitle();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const featured = components.filter((item) => item.featured).slice(0, 3);
  const recent = components.filter((item) => item.added).slice(0, 3);

  function submitSearch(event: FormEvent) {
    event.preventDefault();
    navigate(`/components?q=${encodeURIComponent(query)}`);
  }

  const stats = [
    { to: "/components", value: components.length, label: "Components" },
    { to: "/templates", value: templates.length, label: "Templates" },
    { to: "/components", value: categories.length, label: "Collections" },
  ];

  return (
    <main className="overflow-x-clip">
      <section className={`${container} grid items-center gap-14 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20`}>
        <div>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <Eyebrow><span className="grid size-6 place-items-center rounded-md bg-tint text-accent"><Sparkles size={13} /></span> Components + templates for what’s next</Eyebrow>
          </motion.div>
          <motion.h1
            className="mt-6 text-[clamp(3.25rem,7.4vw,5.75rem)] font-medium leading-[0.98] tracking-[-0.05em] text-fg"
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.06 }}
          >
            Build faster.<br /><span className="font-serif font-normal italic tracking-[-0.03em] text-accent-soft">Design better.</span>
          </motion.h1>
          <motion.p className="mt-6 max-w-lg text-lg leading-8 text-muted" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }}>
            Explore {components.length} components and {templates.length} starter templates. Preview what you need, then copy code to make it yours.
          </motion.p>
          <motion.form
            onSubmit={submitSearch}
            className="mt-8 flex h-13 max-w-md items-center gap-3 rounded-full border border-line bg-surface py-1.5 pl-5 pr-1.5 transition focus-within:border-accent"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.18 }}
          >
            <Search size={17} className="text-muted-2" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${components.length} components…`} aria-label="Search components" className="min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-muted-2" />
            <button aria-label="Search" className="grid size-10 place-items-center rounded-full bg-accent text-accent-fg transition hover:brightness-110"><ArrowRight size={17} /></button>
          </motion.form>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <ButtonLink to="/components">Explore components <ArrowRight size={15} /></ButtonLink>
            <ButtonLink to="/templates" variant="ghost">Browse templates <ArrowUpRight size={15} /></ButtonLink>
          </div>
          <div className="mt-12 flex gap-8 border-t border-line pt-6">
            {stats.map((stat) => (
              <Link key={stat.label} to={stat.to} className="group">
                <strong className="block text-2xl font-medium tracking-tight text-fg transition group-hover:text-accent">{stat.value}</strong>
                <span className="text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">{stat.label}</span>
              </Link>
            ))}
          </div>
        </div>
        <HeroShowcase />
      </section>

      <section className={`${container} border-t border-line py-20`}>
        <SectionHeading eyebrow="A good place to start" title={<>Made for the details that matter.</>} copy="Useful pieces, considered down to the last pixel. Take what you need. Make it yours." to="/components" linkLabel="See all components" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((component, index) => (
            <motion.div key={component.slug} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.07 }}>
              <ComponentCard component={component} />
            </motion.div>
          ))}
        </div>
      </section>

      <section className={`${container} border-t border-line py-20`}>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <Eyebrow>Find your building block</Eyebrow>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-fg sm:text-4xl">Start with a feeling.</h2>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-muted"><Layers3 size={14} /> {categories.length} collections</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link key={category.name} to={`/components?category=${encodeURIComponent(category.name)}`} className="group flex min-h-44 flex-col rounded-xl border border-line bg-surface p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface-2">
              <span className="flex items-center justify-between text-xs text-muted-2"><span className="font-mono text-accent">0{index + 1}</span><ArrowUpRight size={14} className="transition group-hover:text-accent" /></span>
              <span className="mt-6 text-xl font-medium tracking-tight text-fg">{category.name}</span>
              <span className="mt-2 flex-1 text-sm leading-6 text-muted">{categoryDescriptions[category.name]}</span>
              <span className="mt-4 flex items-center justify-between border-t border-line-soft pt-3 text-xs text-muted-2"><span>{String(category.count).padStart(2, "0")} components</span><span className="transition group-hover:text-accent">Explore</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${container} border-t border-line py-20`}>
        <SectionHeading eyebrow="Fresh from the studio" title="Just added, just right." copy="New ideas for whatever you’re making next. Freshly polished and ready to go." to="/components" linkLabel="Browse the library" />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {recent.map((component) => <ComponentCard component={component} key={component.slug} />)}
        </div>
      </section>

      <section className={container}>
        <div className="relative grid items-center gap-10 overflow-hidden rounded-2xl border border-line bg-surface p-8 sm:p-12 lg:grid-cols-[1.1fr_1fr]">
          <div aria-hidden="true" className="absolute -left-20 bottom-[-6rem] size-80 rounded-full bg-accent/15 blur-3xl" />
          <div className="relative">
            <Eyebrow><Sparkles size={12} /> Less starting from zero</Eyebrow>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">Your next great idea deserves a head start.</h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted">Browse complete starting points, remix the good bits, and get to the fun part sooner.</p>
            <ButtonLink to="/templates" className="mt-6">Find your starting point <ArrowRight size={15} /></ButtonLink>
          </div>
          <div className="relative rounded-xl border border-white/10 bg-[#17151a] p-6 text-[#f1edf2] shadow-xl">
            <div className="mb-5 flex items-center justify-between text-[11px] text-white/40"><span>northstar.studio</span><span className="flex gap-1"><i className="size-1.5 rounded-full bg-white/20" /><i className="size-1.5 rounded-full bg-white/20" /><i className="size-1.5 rounded-full bg-white/20" /></span></div>
            <span className="text-[10px] font-medium uppercase tracking-[.14em] text-white/45">Not another workspace</span>
            <p className="mt-3 text-3xl font-medium leading-tight tracking-tight">Work, with<br /><em className="font-serif font-normal text-[#c2aac2]">a little more</em> room.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs text-[#c9becd]">Discover the difference <ArrowUpRight size={12} /></span>
            <div className="mt-5 flex items-center gap-1.5 text-[11px] text-white/40"><i className="size-4 rounded-full bg-[#a78bfa]" /><i className="size-4 rounded-full bg-[#e7ddff]" /><i className="size-4 rounded-full bg-[#d3bb90]" /><i className="size-4 rounded-full bg-[#5eead4]" /><span className="ml-2">+ design system</span></div>
          </div>
          <span className="relative text-sm text-muted lg:col-span-2">01 — {String(templates.length).padStart(2, "0")} <small className="ml-2 text-xs uppercase tracking-[.14em] text-muted-2">Starter templates</small></span>
        </div>
      </section>

      <section className={`${container} flex flex-col gap-2 py-12 text-xs font-medium uppercase tracking-[.14em] text-muted-2 sm:flex-row sm:justify-between`}>
        <span>Good work starts somewhere.</span>
        <span className="inline-flex items-center gap-1">We think here is a pretty good place. <ArrowUpRight size={13} /></span>
      </section>
    </main>
  );
}
