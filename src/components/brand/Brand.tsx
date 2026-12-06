import { Link } from "react-router-dom";
import { BrandMark } from "./BrandMark";

export default function Brand({ className = "" }: { className?: string }) {
  return (
    <Link to="/" aria-label="Prism UI home" className={`inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight text-fg ${className}`}>
      <BrandMark />
      <span>Prism<sup className="ml-0.5 align-super text-[9px] font-normal text-muted">®</sup></span>
    </Link>
  );
}
