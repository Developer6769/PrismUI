import { components } from "../../../data/components";
import { templates } from "../../../data/templates";

interface AboutStatsProps {
  sourceStats: { files: number; lines: number } | null;
}

export function AboutStats({ sourceStats }: AboutStatsProps) {
  const stats = [
    { value: sourceStats ? sourceStats.lines.toLocaleString("en-US") : "…", label: `lines across ${sourceStats ? sourceStats.files : "…"} files` },
    { value: components.length, label: "UI components" },
    { value: templates.length, label: "page templates" },
  ];

  return (
    <div className="mt-6 grid grid-cols-3 gap-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-xl border border-line bg-surface-2 p-3.5">
          <strong className="block text-xl font-medium tracking-tight">{stat.value}</strong>
          <span className="mt-1 block text-xs leading-4 text-muted">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
