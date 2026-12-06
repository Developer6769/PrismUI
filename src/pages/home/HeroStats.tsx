import { Link } from "react-router-dom";
import { categories } from "../../data/categories";
import { components } from "../../data/components";
import { templates } from "../../data/templates";

export function HeroStats() {
  const stats = [
    { to: "/components", value: components.length, label: "Components" },
    { to: "/templates", value: templates.length, label: "Templates" },
    { to: "/components", value: categories.length, label: "Collections" },
  ];

  return (
    <div className="mt-12 flex gap-8 border-t border-line pt-6">
      {stats.map((stat) => (
        <Link key={stat.label} to={stat.to} className="group">
          <strong className="block text-2xl font-medium tracking-tight text-fg transition group-hover:text-accent">{stat.value}</strong>
          <span className="text-[11px] font-medium uppercase tracking-[.14em] text-muted-2">{stat.label}</span>
        </Link>
      ))}
    </div>
  );
}
