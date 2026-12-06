import { cn } from "../../../utils/cn";
import { DAvatar } from "../kit/DAvatar";
import { highlight } from "../classes";
import { useDemo } from "../context/useDemo";

export function AvatarDemo() {
  const { step } = useDemo();
  return (
    <div className="flex -space-x-2.5" aria-label="Project members">
      <DAvatar initials="JM" tone="lilac" className={cn("size-11 text-sm", highlight(step === 1))} />
      <DAvatar initials="AK" tone="orange" className={cn("size-11 text-sm", highlight(step === 2))} />
      <DAvatar initials="SL" tone="blue" className={cn("size-11 text-sm", highlight(step === 0))} />
      <DAvatar initials="+3" tone="more" className="size-11 text-sm" />
    </div>
  );
}
