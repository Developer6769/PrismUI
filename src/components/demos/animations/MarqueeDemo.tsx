export function MarqueeDemo() {
  const items = ["MAKE SOMETHING GOOD", "✳", "KEEP IT THOUGHTFUL", "✳"];
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-d-line bg-d-bg py-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 whitespace-nowrap text-sm font-medium tracking-[.14em]">
        {[...items, ...items, ...items, ...items].map((item, index) => <span key={index} className={item === "✳" ? "text-demo" : ""}>{item}</span>)}
      </div>
    </div>
  );
}
