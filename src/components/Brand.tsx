import { Link } from "react-router-dom";

export function BrandMark({ className = "size-5" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid -rotate-[9deg] grid-cols-2 gap-0.5 ${className}`}>
      {[1, 0.6, 0.6, 1].map((opacity, index) => (
        <i key={index} style={{ opacity }} className="block rounded-[3px] bg-gradient-to-br from-[#a78bfa] to-[#6e54af]" />
      ))}
    </span>
  );
}

export default function Brand({ className = "" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Prism UI home" className={`inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-fg ${className}`}>
      <BrandMark />
      <span>Prism<sup className="ml-0.5 align-super text-[9px] font-normal text-muted">®</sup></span>
    </Link>
  );
}
