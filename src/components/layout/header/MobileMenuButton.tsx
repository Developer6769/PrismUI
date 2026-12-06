import { Menu, X } from "lucide-react";
import { cn } from "../../../utils/cn";
import { iconButton } from "./iconButton";

interface MobileMenuButtonProps {
  open: boolean;
  onToggle: () => void;
}

export function MobileMenuButton({ open, onToggle }: MobileMenuButtonProps) {
  return (
    <button className={cn(iconButton, "md:hidden")} onClick={onToggle} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
      {open ? <X size={18} /> : <Menu size={18} />}
    </button>
  );
}
