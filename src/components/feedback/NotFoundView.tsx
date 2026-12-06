import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "../ui/ButtonLink";
import { Eyebrow } from "../ui/Eyebrow";

export function NotFoundView({ eyebrow, title, accent, to, label }: { eyebrow: string; title: string; accent: string; to: string; label: string }) {
  return (
    <main className="mx-auto flex min-h-[520px] w-full max-w-[1200px] flex-col items-start justify-center px-5 sm:px-8">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-5 text-[clamp(2.75rem,6vw,4.5rem)] font-medium leading-none tracking-[-0.045em]">
        {title}<br /><span className="font-serif font-normal italic text-accent-soft">{accent}</span>
      </h1>
      <ButtonLink to={to} className="mt-8">{label} <ArrowLeft size={15} /></ButtonLink>
    </main>
  );
}
