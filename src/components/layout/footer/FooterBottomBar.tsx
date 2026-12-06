import { container } from "../../../classes/container";
import { AUTHORS } from "../../../data/credits";

export function FooterBottomBar({ onAbout }: { onAbout: () => void }) {
  return (
    <div className="border-t border-line">
      <div className={`${container} flex flex-col gap-3 py-6 text-xs text-muted-2 sm:flex-row sm:items-center sm:justify-between`}>
        <span>© {new Date().getFullYear()} Prism UI. Made by {AUTHORS}.</span>
        <div className="flex items-center gap-5">
          <button type="button" onClick={onAbout} className="transition hover:text-fg">About this site</button>
          <span>Designed with intention <span className="text-accent">✳</span></span>
        </div>
      </div>
    </div>
  );
}
