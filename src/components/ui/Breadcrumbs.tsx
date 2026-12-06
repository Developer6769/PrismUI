import { Link } from "react-router-dom";

export function Breadcrumbs({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 py-6 text-sm text-muted-2">
      {items.map((item, index) => (
        <span key={item.label} className="flex items-center gap-2">
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.to ? <Link to={item.to} className="transition hover:text-fg">{item.label}</Link> : <strong className="font-medium text-fg">{item.label}</strong>}
        </span>
      ))}
    </nav>
  );
}
