import { technologies } from "../../../data/technologies";
import { Eyebrow } from "../../ui/Eyebrow";

export function TechnologyList() {
  return (
    <div className="mt-6">
      <Eyebrow>Technologies</Eyebrow>
      <ul className="mt-3 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <li key={tech} className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted">{tech}</li>
        ))}
      </ul>
    </div>
  );
}
