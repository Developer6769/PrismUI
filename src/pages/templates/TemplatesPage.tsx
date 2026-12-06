import { templates } from "../../data/templates";
import { container } from "../../classes/container";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { TemplatesHero } from "./TemplatesHero";
import { TemplatesCount } from "./TemplatesCount";
import { TemplateCard } from "./TemplateCard";
import { TemplatesCta } from "./TemplatesCta";

export default function TemplatesPage() {
  useDocumentTitle("Templates");

  return (
    <main className={`${container} pb-8`}>
      <TemplatesHero />
      <TemplatesCount />
      <section className="grid gap-5 md:grid-cols-2">
        {templates.map((template, index) => <TemplateCard key={template.slug} template={template} index={index} />)}
      </section>
      <TemplatesCta />
    </main>
  );
}
