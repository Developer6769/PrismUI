import { DEyebrow } from "../kit/DEyebrow";

export function BackgroundDemo() {
  return (
    <div className="relative grid min-h-52 w-full max-w-sm place-items-center overflow-hidden rounded-2xl border border-d-line bg-d-bg p-8 text-center">
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-demo/20 blur-3xl" />
      <div className="relative grid gap-3"><DEyebrow className="justify-self-center text-d-fg">A moment of calm</DEyebrow><strong className="text-2xl font-medium leading-tight tracking-tight">Take a breath.<br />Then make something.</strong><span className="text-sm text-d-fg">A little space to think clearly.</span></div>
    </div>
  );
}
