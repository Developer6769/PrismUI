import { NotFoundView } from "../components/feedback/NotFoundView";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page not found");
  return <NotFoundView eyebrow="404 — Not found" title="Nothing here" accent="but possibility." to="/" label="Back home" />;
}
