import { motion } from "framer-motion";

import { components } from "../../data/components";
import ComponentCard from "../../components/library/ComponentCard";
import { container } from "../../classes/container";

import { SectionHeading } from "./SectionHeading";

export function FeaturedSection() {
  const featured = components.filter((item) => item.featured).slice(0, 3);

  return (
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
  );
}
