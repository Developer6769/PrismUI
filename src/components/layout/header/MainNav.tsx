import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { REPO_URL } from "../../../data/site";
import { cn } from "../../../utils/cn";
import { navLink } from "./navLink";

interface MainNavProps {
  open: boolean;
  onNavigate: () => void;
}

export function MainNav({ open, onNavigate }: MainNavProps) {
  const navClass = ({ isActive }: { isActive: boolean }) => cn(navLink, isActive && "text-fg");

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0",
        open ? "absolute inset-x-0 top-16 flex flex-col border-b border-line bg-page px-5 pb-4 pt-2" : "hidden",
      )}
    >
      <NavLink to="/components" className={navClass} onClick={() => onNavigate()}>Components</NavLink>
      <NavLink to="/templates" className={navClass} onClick={() => onNavigate()}>Templates</NavLink>
      <NavLink to="/docs" className={navClass} onClick={() => onNavigate()}>Docs</NavLink>
      <a href={REPO_URL} target="_blank" rel="noreferrer" className={cn(navLink, "inline-flex items-center gap-1")} onClick={() => onNavigate()}>
        GitHub <ArrowUpRight size={12} />
      </a>
    </nav>
  );
}
