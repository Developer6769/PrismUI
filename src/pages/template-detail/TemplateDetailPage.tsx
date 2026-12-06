import { useParams } from "react-router-dom";
import { templates } from "../../data/templates";
import { NotFoundView } from "../../components/feedback/NotFoundView";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { TemplateWorkspace } from "./TemplateWorkspace";

export default function TemplateDetailPage() {
  const { slug } = useParams();
  const template = templates.find((item) => item.slug === slug);
  useDocumentTitle(template?.title ?? "Template not found");

  if (!template) return <NotFoundView eyebrow="Nothing to see here" title="That template" accent="isn’t here yet." to="/templates" label="Back to templates" />;
  return <TemplateWorkspace key={template.slug} template={template} />;
}
