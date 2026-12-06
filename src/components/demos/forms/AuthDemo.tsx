import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DButton } from "../kit/DButton";
import { field, helper, panel } from "../classes";
import { useAuto } from "../context/useAuto";
import { useTypingScript } from "../typing";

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
