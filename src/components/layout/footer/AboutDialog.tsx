import type { Ref } from "react";
import { X } from "lucide-react";

import { AUTHORS } from "../../../data/credits";
import { Eyebrow } from "../../ui/Eyebrow";

import { AboutStats } from "./AboutStats";
import { TechnologyList } from "./TechnologyList";

interface AboutDialogProps {
  ref: Ref<HTMLDialogElement>;
  onClose: () => void;
  sourceStats: { files: number; lines: number } | null;
}

export function AboutDialog({ ref, onClose, sourceStats }: AboutDialogProps) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="about-site-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Eyebrow>Behind the scenes</Eyebrow>
            <h2 id="about-site-title" className="mt-2 text-2xl font-medium tracking-tight">About this site</h2>
          </div>
          <button type="button" aria-label="Close dialog" onClick={onClose} className="grid size-8 place-items-center rounded-lg text-muted transition hover:bg-surface-3 hover:text-fg">
            <X size={16} />
          </button>
        </div>
        <p className="mt-4 text-sm leading-6 text-muted">
          Prism UI is a thoughtfully crafted library of reusable interface components and ready-to-explore page templates. Made by {AUTHORS}.
        </p>
        <AboutStats sourceStats={sourceStats} />
        <TechnologyList />
      </div>
    </dialog>
  );
}
