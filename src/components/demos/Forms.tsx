import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { cn } from "../cn";
import { DButton, DEyebrow } from "./kit";
import { field, helper, panel } from "./classes";
import { useAuto } from "./context";
import { useTypingScript } from "./typing";

const label = "grid gap-2 text-sm text-d-muted";

export function InputDemo() {
  const [value, setValue] = useState("");
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("alex@example.com", setValue);
  });
  return (
    <label className={cn(label, "w-full max-w-xs")}>Email address
      <input type="email" value={value} onChange={(event) => setValue(event.target.value)} placeholder="you@company.com" className={field} />
      <small className={helper}>We’ll only use this to send your receipt.</small>
    </label>
  );
}

export function AuthDemo({ signup }: { signup?: boolean }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [done, setDone] = useAuto((step) => step === 2);
  useTypingScript((step, { typeText }) => {
    if (step === 0) { setName(""); setEmail(""); setPassword(""); }
    if (step === 1) {
      if (signup) typeText("Alex Morgan", setName);
      typeText("alex@example.com", setEmail, signup ? 280 : 0);
      typeText("prismdemo", setPassword, signup ? 620 : 320);
    }
  });
  return (
    <form className={cn(panel, "grid gap-3")} onSubmit={(event) => { event.preventDefault(); setDone(true); }}>
      <span className="grid size-9 place-items-center rounded-lg bg-demo/15 text-demo"><Sparkles size={17} /></span>
      <h3 className="text-xl font-medium tracking-tight">{signup ? "Create your account" : "Welcome back"}</h3>
      <p className="-mt-1 text-sm text-d-muted">{signup ? "Start building something wonderful." : "Sign in to pick up where you left off."}</p>
      {signup && <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" className={field} />}
      <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Work email" required className={field} />
      <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" required className={field} />
      <DButton type="submit">{done ? "You're signed in" : signup ? "Create account" : "Sign in"} <ArrowRight size={15} /></DButton>
      <small className={cn(helper, "text-center")}>By continuing, you agree to our Terms of Service.</small>
    </form>
  );
}

export function SearchDemo() {
  const [value, setValue] = useState("");
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("brand identity", setValue);
  });
  return (
    <label className="flex h-11 w-full max-w-sm items-center gap-3 rounded-full border border-d-line bg-d-bg px-4 text-d-muted transition focus-within:border-demo">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Search anything…" className="min-w-0 flex-1 bg-transparent text-sm text-d-fg outline-none placeholder:text-d-muted/70" />
      {value && <span className="hidden whitespace-nowrap text-[11px] @sm:inline">Press enter to search</span>}
    </label>
  );
}

export function CheckboxDemo() {
  const [first, setFirst] = useAuto((step) => step % 2 === 0);
  const [second, setSecond] = useState(false);
  const row = (checked: boolean, onChange: (value: boolean) => void, title: string, note: string) => (
    <label className="flex cursor-pointer items-start gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="peer sr-only" />
      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-d-line bg-d-bg text-transparent transition peer-checked:border-demo peer-checked:bg-demo peer-checked:text-[#17141f] peer-focus-visible:outline-2 peer-focus-visible:outline-demo"><Check size={13} /></span>
      <span>{title}<small className="block text-xs text-d-muted">{note}</small></span>
    </label>
  );
  return <div className="grid w-full max-w-xs gap-4">{row(first, setFirst, "Product updates", "News, releases, and a little inspiration.")}{row(second, setSecond, "Team activity", "When something changes in your workspace.")}</div>;
}

export function ToggleDemo() {
  const [on, setOn] = useAuto((step) => step % 2 === 0);
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-xl border border-d-line bg-d-bg p-4 text-sm">
      <div><strong className="block font-medium">Weekly digest</strong><small className="text-xs text-d-muted">A thoughtful summary, every Monday.</small></div>
      <button role="switch" aria-checked={on} aria-label="Weekly digest" onClick={() => setOn(!on)} className={cn("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-demo" : "bg-d-soft")}>
        <span className={cn("absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} />
      </button>
    </div>
  );
}

export function RadioDemo() {
  const [active, setActive] = useAuto((step) => step);
  return (
    <div className="grid w-full max-w-xs gap-2 text-sm">
      <span className="mb-1 text-d-muted">Plan cadence</span>
      {["Monthly", "Quarterly", "Yearly"].map((item, index) => (
        <label key={item} className={cn("flex cursor-pointer items-center gap-3 rounded-demo border px-3.5 py-2.5 transition", active === index ? "border-demo bg-demo/10" : "border-d-line bg-d-bg hover:bg-d-soft")}>
          <input type="radio" name="plan" checked={active === index} onChange={() => setActive(index)} className="sr-only" />
          <span className={cn("grid size-4 place-items-center rounded-full border", active === index ? "border-demo" : "border-d-line")}>{active === index && <i className="size-2 rounded-full bg-demo" />}</span>
          <span className="flex-1">{item}</span>
          {index === 2 && <small className="text-xs text-demo">Save 20%</small>}
        </label>
      ))}
    </div>
  );
}

export function RangeDemo() {
  const [value, setValue] = useAuto((step) => [5, 12, 20][step]);
  return (
    <div className="grid w-full max-w-xs gap-3 text-sm">
      <div className="flex items-center justify-between"><strong className="font-medium">Team size</strong><span className="text-d-muted">{value} people</span></div>
      <input type="range" min="2" max="24" value={value} onChange={(event) => setValue(Number(event.target.value))} aria-label="Team size" className="w-full accent-[var(--demo-accent)]" />
      <div className="flex justify-between text-xs text-d-muted"><span>2</span><span>24</span></div>
    </div>
  );
}

export function UploadDemo() {
  const [done, setDone] = useAuto((step) => step === 2);
  return (
    <button onClick={() => setDone(!done)} className="grid w-full max-w-xs place-items-center gap-1.5 rounded-xl border border-dashed border-d-line bg-d-bg px-6 py-8 text-center transition hover:border-demo">
      <span className="mb-1 grid size-9 place-items-center rounded-full bg-demo/15 text-demo"><ArrowUpRight size={15} /></span>
      <strong className="text-sm font-medium">{done ? "brand-assets.zip" : "Drop files here"}</strong>
      <small className="text-xs text-d-muted">{done ? "2.4 MB · Ready to upload" : "or click to browse"}</small>
    </button>
  );
}

export function TextareaDemo() {
  const [value, setValue] = useState("");
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("Initial concept is ready for review.", setValue);
  });
  return (
    <label className={cn(label, "w-full max-w-xs")}>Project notes
      <textarea value={value} onChange={(event) => setValue(event.target.value)} placeholder="What should the team know?" rows={4} className={cn(field, "h-auto resize-none py-2.5")} />
      <small className={helper}>Share context with everyone on the project.</small>
    </label>
  );
}

export function DateDemo() {
  const dates = ["2026-12-18", "2026-12-22", "2026-12-29"];
  const [value, setValue] = useAuto((step) => dates[step]);
  return (
    <label className={cn(label, "w-full max-w-xs")}>Due date
      <input type="date" value={value} onChange={(event) => setValue(event.target.value)} className={cn(field, "[color-scheme:inherit]")} />
    </label>
  );
}

export function ValidationDemo() {
  const [value, setValue] = useState("");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  useTypingScript((step, { typeText }) => {
    if (step === 0) setValue("");
    if (step === 1) typeText("alex@example", setValue);
    if (step === 2) typeText("alex@example.com", setValue);
  });
  return (
    <label className={cn(label, "w-full max-w-xs")}>Email address
      <input type="email" value={value} onChange={(event) => setValue(event.target.value)} aria-invalid={!valid}
        className={cn(field, valid ? "border-emerald-500" : value && "border-red-500 focus:border-red-500")} />
      <small className={cn("text-xs", valid ? "text-emerald-400" : "text-red-400")}>{valid ? "Email address looks good." : "Please enter a complete email address."}</small>
    </label>
  );
}

export function RatingDemo() {
  const [rating, setRating] = useAuto((step) => [5, 3, 4][step]);
  const [hover, setHover] = useState(0);
  return (
    <div className="grid justify-items-center gap-3">
      <DEyebrow>How was your experience?</DEyebrow>
      <div role="group" aria-label="Rate your experience" onMouseLeave={() => setHover(0)} className="flex gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <button key={value} type="button" onMouseEnter={() => setHover(value)} onFocus={() => setHover(value)} onBlur={() => setHover(0)} onClick={() => { setRating(value); setHover(0); }}
            aria-pressed={value === rating} aria-label={`${value} star${value === 1 ? "" : "s"}`}
            className={cn("text-3xl leading-none transition hover:scale-110", value <= (hover || rating) ? "text-amber-400" : "text-d-line")}>★</button>
        ))}
      </div>
      <small className={helper}>{hover ? `Previewing ${hover} star${hover === 1 ? "" : "s"}` : `Your rating: ${rating} stars`}</small>
    </div>
  );
}

export function ContactFormDemo() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useAuto((step) => step === 2);
  useTypingScript((step, { typeText }) => {
    if (step === 0) { setEmail(""); setMessage(""); }
    if (step === 1) { typeText("alex@example.com", setEmail); typeText("Tell me more about this project.", setMessage, 280); }
  });
  return (
    <form className={cn(panel, "grid gap-3")} onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
      <DEyebrow>We’re here to help</DEyebrow>
      <strong className="text-lg font-medium">{sent ? "Thanks for reaching out." : "Send us a note."}</strong>
      <label className={label}>Your email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className={field} /></label>
      <label className={label}>Message<textarea required rows={3} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="How can we help?" className={cn(field, "h-auto resize-none py-2.5")} /></label>
      <DButton type="submit">{sent ? "Message sent" : "Send message"} <ArrowRight size={14} /></DButton>
    </form>
  );
}
