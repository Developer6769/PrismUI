import { DEyebrow } from "../kit/DEyebrow";
import { Disclosure } from "../overlays/Disclosure";

export function FaqDemo() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <DEyebrow>Good to know</DEyebrow>
      <h2 className="text-xl font-medium tracking-tight">A few things you might be wondering.</h2>
      <Disclosure items={[["How do I get started?", "Choose a component, preview it, and adapt the code."], ["Can I use these in my project?", "Yes. Copy the code and tailor it to your needs."]]} />
    </div>
  );
}
