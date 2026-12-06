import { motion, useReducedMotion } from "framer-motion";
import ComponentCard from "../../components/library/ComponentCard";
import type { LibraryComponent } from "../../types/LibraryComponent";

export function ResultsGrid({ results }: { results: LibraryComponent[] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {results.map((component, index) => (
        <motion.div
          key={component.slug}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.42, delay: shouldReduceMotion ? 0 : (index % 4) * 0.055, ease: "easeOut" }}
        >
          <ComponentCard component={component} />
        </motion.div>
      ))}
    </div>
  );
}
