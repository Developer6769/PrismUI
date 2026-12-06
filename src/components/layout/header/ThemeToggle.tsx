import { Moon, Sun } from "lucide-react";
import { iconButton } from "./iconButton";

interface ThemeToggleProps {
  light: boolean;
  onToggle: () => void;
}

export function ThemeToggle({ light, onToggle }: ThemeToggleProps) {
  return (
    <button className={iconButton} onClick={onToggle} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}>
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}
