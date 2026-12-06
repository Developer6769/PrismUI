import { cn } from "../../../utils/cn";
import { useAuto } from "../context/useAuto";

export function PaginationDemo() {
  const [active, setActive] = useAuto((step) => step);
  const page = (current: boolean) => cn("grid size-9 place-items-center rounded-lg border text-sm transition", current ? "border-demo bg-demo text-[#17141f]" : "border-d-line text-d-muted hover:bg-d-soft hover:text-d-fg");
  return (
    <nav aria-label="Pagination" className="flex items-center gap-1.5">
      <button onClick={() => setActive(Math.max(active - 1, 0))} aria-label="Previous page" className={page(false)}>←</button>
      {[1, 2, 3].map((number, index) => <button key={number} onClick={() => setActive(index)} aria-current={active === index ? "page" : undefined} className={page(active === index)}>{number}</button>)}
      <span className="px-1 text-d-muted">…</span>
      <button onClick={() => setActive(4)} className={page(active === 4)}>8</button>
      <button onClick={() => setActive(Math.min(active + 1, 4))} aria-label="Next page" className={page(false)}>→</button>
    </nav>
  );
}
