import { useParams } from "react-router-dom";
import { components } from "../../data/components";
import { NotFoundView } from "../../components/feedback/NotFoundView";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { ComponentWorkspace } from "./ComponentWorkspace";

export default function DetailPage() {
  const { slug } = useParams();
  const component = components.find((item) => item.slug === slug);
  useDocumentTitle(component?.name ?? "Component not found");

  if (!component) return <NotFoundView eyebrow="Nothing to see here" title="That component" accent="has wandered off." to="/components" label="Back to the library" />;
  return <ComponentWorkspace key={component.slug} component={component} />;
}
