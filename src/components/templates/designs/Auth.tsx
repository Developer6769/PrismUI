import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "../../../utils/cn";
import { Frame } from "../shared/Frame";
import { Serif } from "../shared/Serif";
import { useAutoDemo } from "../shared/useAutoDemo";

const input = "mt-1.5 h-10 w-full rounded-lg border border-white/15 bg-white/[.04] px-3 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-violet-300";

export default function Auth() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { ref, handlers } = useAutoDemo((step, { typeText }) => {
    if (step === 0) {
      setSubmitted(false); setIsSignUp(false); setName(""); setEmail(""); setPassword("");
      return;
    }
    setSubmitted(false);
    setIsSignUp(step === 2);
    if (step === 1) {
      typeText("alex@example.com", setEmail);
      typeText("prismdemo", setPassword, 280);
    } else {
      typeText("Alex Morgan", setName);
      typeText("alex@example.com", setEmail, 180);
      typeText("prismdemo", setPassword, 360, () => setSubmitted(true));
    }
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    setSubmitted(true);
  }
  function switchMode() {
    setIsSignUp(!isSignUp); setSubmitted(false); setResetSent(false); setName(""); setEmail(""); setPassword("");
  }

  return (
    <Frame ref={ref} {...handlers} className="grid min-h-[34rem] bg-[#121016] text-[#eeeaf1] @3xl:grid-cols-2">
      <section className="hidden flex-col justify-between bg-[radial-gradient(ellipse_at_30%_20%,rgb(139_92_246/0.28),transparent_60%)] p-10 @3xl:flex">
        <a className="text-xs tracking-[.16em] text-white/70">◈ &nbsp;SOMETHING GOOD</a>
        <div>
          <span className="text-2xl text-violet-300">✳</span>
          <h2 className="mt-4 text-4xl font-medium leading-[1.05] tracking-tight">A quieter place<br />to do your <Serif className="text-violet-300">best work.</Serif></h2>
          <p className="mt-4 max-w-sm text-white/55">A little more space for the thoughts that matter and the people who make them happen.</p>
        </div>
        <span className="text-[10px] tracking-[.16em] text-white/60">GOOD WORK, WELL MADE. &nbsp; © 2025</span>
      </section>
      <section className="grid place-items-center p-6 @2xl:p-10">
        <form onSubmit={submit} className="w-full max-w-sm">
          <span className="grid size-9 place-items-center rounded-lg bg-violet-300/15 text-violet-300">◈</span>
          <h2 className="mt-5 text-2xl font-medium tracking-tight">{submitted ? "You’re all set." : isSignUp ? "Create your account" : "Welcome back"}</h2>
          <p className="mb-5 mt-1 text-white/50">{submitted ? "Your workspace is ready when you are." : isSignUp ? "A good place to start something good." : "Let’s pick up right where you left off."}</p>
          {isSignUp && <label className="mb-3 block text-xs text-white/60">Full name<input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jordan Miller" className={input} /></label>}
          <label className="mb-3 block text-xs text-white/60">Email address<input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={input} /></label>
          <label className="mb-4 block text-xs text-white/60">
            <span className="flex items-center justify-between">Password<button type="button" onClick={() => setResetSent(true)} className="text-violet-300">{resetSent ? "Check your inbox" : "Forgot?"}</button></span>
            <input required type="password" autoComplete={isSignUp ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" className={input} />
          </label>
          <button type="submit" className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-violet-300 text-xs font-medium text-black transition hover:brightness-110">
            {submitted ? "Continue to workspace" : isSignUp ? "Create account" : "Sign in"} <ArrowRight size={14} />
          </button>
          <div className={cn("my-4 flex items-center gap-3 text-[10px] tracking-[.16em] text-white/60", "before:h-px before:flex-1 before:bg-white/10 after:h-px after:flex-1 after:bg-white/10")}>OR CONTINUE WITH</div>
          <button type="button" className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-white/15 text-xs transition hover:bg-white/5"><b className="text-sm">G</b> Continue with Google</button>
          <small className="mt-4 block text-center text-white/60">{isSignUp ? "Already have an account?" : "New to Something Good?"} <button type="button" onClick={switchMode} className="text-violet-300">{isSignUp ? "Sign in" : "Create an account"}</button></small>
          <span className="mt-6 block text-center text-[11px] text-white/60">By continuing, you agree to our Terms and Privacy Policy.</span>
        </form>
      </section>
    </Frame>
  );
}
