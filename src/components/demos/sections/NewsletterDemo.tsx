import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { DEyebrow } from "../kit/DEyebrow";
import { field } from "../classes";
import { useAuto } from "../context/useAuto";

export function NewsletterDemo() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <form className="grid w-full max-w-sm gap-3 rounded-2xl border border-d-line bg-d-bg p-5" onSubmit={(event) => { event.preventDefault(); setDone(true); }}>
      <DEyebrow>A note now and then</DEyebrow>
      <strong className="text-xl font-medium tracking-tight">{done ? "You're on the list." : "Good ideas, delivered gently."}</strong>
      <p className="text-sm text-d-muted">Occasional updates, always worth opening.</p>
      <div className="flex gap-2">
        <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" aria-label="Email address" className={field} />
        <button type="submit" aria-label="Subscribe" className="grid size-10 shrink-0 place-items-center rounded-demo bg-demo text-[#17141f]">{done ? <Check size={14} /> : <ArrowRight size={14} />}</button>
      </div>
    </form>
  );
}
