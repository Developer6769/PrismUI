import { cn } from "../../../utils/cn";
import { useDemo } from "../context/useDemo";

export function KanbanDemo() {
  const { step } = useDemo();
  const columns = [["To do", "Outline project brief", "Review references"], ["In progress", "Build first concept"], ["Done", "Kickoff meeting"]];
  const dots = ["bg-violet-400", "bg-sky-400", "bg-emerald-400"];
  return (
    <div className="grid w-full max-w-xl grid-cols-3 gap-2 @sm:gap-3">
      {columns.map(([column, ...tasks], columnIndex) => (
        <section key={column} className={cn("rounded-xl border bg-d-soft/60 p-2.5 transition", step === columnIndex ? "border-demo/50" : "border-d-line")}>
          <span className="mb-2 flex items-center justify-between px-1 text-[10px] font-medium uppercase tracking-[.14em] text-d-muted">{column}<small className="rounded-full bg-d-bg px-1.5">{tasks.length}</small></span>
          <div className="grid gap-2">
            {tasks.map((task, index) => (
              <article key={task} className={cn("rounded-lg border border-d-line bg-d-bg p-2.5 text-xs transition", step === columnIndex && index === 0 && "ring-2 ring-demo/50")}>
                <i className={cn("mb-2 block h-1 w-6 rounded-full", dots[(columnIndex + index) % 3])} />{task}<small className="mt-1.5 block text-d-muted">{index ? "Today" : "Avery M."}</small>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
