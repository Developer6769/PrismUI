import { DButton } from "../kit/DButton";
import { DEyebrow } from "../kit/DEyebrow";
import { LiveDot } from "../kit/LiveDot";
import { useAuto } from "../context/useAuto";

export function HeroDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <div className="grid max-w-md justify-items-center gap-4 text-center">
      <DEyebrow><LiveDot /> A better way to work</DEyebrow>
      <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.04em] @sm:text-5xl">Make good work<br /><em className="font-serif font-normal text-demo">feel effortless.</em></h2>
      <p className="text-sm text-d-muted">A thoughtful workspace for people building what’s next.</p>
      <DButton onClick={() => setDone(!done)}>{done ? "You're all set" : "Find your flow"}</DButton>
    </div>
  );
}
