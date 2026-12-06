import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { components } from "../../data/components";
import { templates } from "../../data/templates";
import { Eyebrow } from "../../components/ui/Eyebrow";
import { ButtonLink } from "../../components/ui/ButtonLink";
import { container } from "../../classes/container";
import { HeroSearch } from "./HeroSearch";
import { HeroStats } from "./HeroStats";
import { HeroShowcase } from "./HeroShowcase";

export function HeroSection() {
  return (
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
        <HeroSearch />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <ButtonLink to="/components">Explore components <ArrowRight size={15} /></ButtonLink>
          <ButtonLink to="/templates" variant="ghost">Browse templates <ArrowUpRight size={15} /></ButtonLink>
        </div>
        <HeroStats />
      </div>
      <HeroShowcase />
    </section>
  );
}
