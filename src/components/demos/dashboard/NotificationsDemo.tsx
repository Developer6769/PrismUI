import { cn } from "../../../utils/cn";
import { DAvatar } from "../kit/DAvatar";
import { useAuto } from "../context/useAuto";

export function NotificationsDemo() {
  const [unread, setUnread] = useAuto((step) => step !== 2);
  const rows = [["AK", "orange", "Avery mentioned you", "In Website refresh · 8 min ago"], ["SL", "blue", "A review is ready", "Brand exploration · 2 hours ago"], ["JM", "lilac", "Milestone completed", "Design handoff · Yesterday"]] as const;
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-d-line bg-d-bg text-sm">
      <div className="flex items-center justify-between border-b border-d-line px-4 py-3"><strong className="font-medium">Notifications</strong><button onClick={() => setUnread(!unread)} className="text-xs text-demo">{unread ? "Mark all read" : "All caught up"}</button></div>
      {rows.map(([initials, tone, title, meta], index) => (
        <article key={title} className={cn("flex items-center gap-3 border-b border-d-line px-4 py-3 last:border-0", index === 0 && unread && "bg-demo/5")}>
          <DAvatar initials={initials} tone={tone} /><span className="flex-1"><strong className="block font-medium">{title}</strong><small className="text-xs text-d-muted">{meta}</small></span>
          {index === 0 && unread && <i className="size-2 rounded-full bg-demo" />}
        </article>
      ))}
    </div>
  );
}
