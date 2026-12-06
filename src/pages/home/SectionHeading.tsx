import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Eyebrow } from "../../components/ui/Eyebrow";

export function SectionHeading({ eyebrow, title, copy, to, linkLabel }: { eyebrow: string; title: React.ReactNode; copy: React.ReactNode; to: string; linkLabel: string }) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-md">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-3xl font-medium leading-tight tracking-tight text-fg sm:text-4xl">{title}</h2>
      </div>
      <p className="max-w-sm text-sm leading-6 text-muted">{copy}</p>
      <Link to={to} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent">{linkLabel} <ArrowRight size={15} /></Link>
    </div>
  );
}
