import { components } from "../data/components";
import { templates } from "../data/templates";
import { REPO_URL } from "../data/site";

export function getRegistry() {
  return {
    name: "prism-ui",
    homepage: REPO_URL,
    components: components.map(({ slug, name, category, description, tags, kind }) => ({ slug, name, category, description, tags, kind, doc: `docs/components/${slug}.md`, path: `/components/${slug}` })),
    templates: templates.map(({ slug, title, category, description, tags, kind }) => ({ slug, name: title, category, description, tags, kind, doc: `docs/templates/${slug}.md`, path: `/templates/${slug}` })),
  };
}
