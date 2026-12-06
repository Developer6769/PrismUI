import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../../../utils/cn";
import { DButton } from "../kit/DButton";
import { DEyebrow } from "../kit/DEyebrow";
import { field, panel } from "../classes";
import { useAuto } from "../context/useAuto";
import { useTypingScript } from "../typing";
import { label } from "./classes";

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
