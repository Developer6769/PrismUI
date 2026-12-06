import { DAvatar } from "../kit/DAvatar";
import { testimonials } from "../data/testimonials";
import { useDemo } from "../context/useDemo";

export function TestimonialDemo() {
  const { step } = useDemo();
  const item = testimonials[step];
  const tone = item.avatar.replace("avatar-", "") as "lilac" | "orange" | "blue";
  return (
    <figure className="w-full max-w-sm rounded-2xl border border-d-line bg-d-bg p-6">
      <span className="font-serif text-5xl leading-none text-demo">“</span>
      <blockquote key={step} className="mt-1 animate-fade-up font-serif text-xl leading-7">{item.quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3 text-sm"><DAvatar initials={item.initials} tone={tone} /><span key={step} className="animate-fade-up"><strong className="block font-medium">{item.name}</strong><small className="text-xs text-d-muted">{item.title}</small></span></figcaption>
    </figure>
  );
}
