export function BrandMark({ className = "size-5" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid -rotate-[9deg] grid-cols-2 gap-0.5 ${className}`}>
      {[1, 0.6, 0.6, 1].map((opacity, index) => (
        <i key={index} style={{ opacity }} className="block rounded-[3px] bg-gradient-to-br from-[#a78bfa] to-[#6e54af]" />
      ))}
    </span>
  );
}
