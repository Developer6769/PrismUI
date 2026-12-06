import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { buttonClass } from "../../classes/buttonClass";
import { container } from "../../classes/container";
import { cn } from "../../utils/cn";
import Brand from "../brand/Brand";

import { HeaderSearch } from "./header/HeaderSearch";
import { MainNav } from "./header/MainNav";
import { MobileMenuButton } from "./header/MobileMenuButton";
import { ThemeToggle } from "./header/ThemeToggle";

interface HeaderProps {
  light: boolean;
  onToggleTheme: () => void;
}

export default function Header({ light, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/85 backdrop-blur-xl">
      <div className={cn(container, "flex h-16 items-center justify-between gap-4")}>
        <Brand />
        <MainNav open={mobileOpen} onNavigate={() => setMobileOpen(false)} />

        <div className="flex items-center gap-1.5">
          <HeaderSearch onNavigate={() => setMobileOpen(false)} />
          <ThemeToggle light={light} onToggle={onToggleTheme} />
          <Link to="/components" className={buttonClass("secondary", "h-9 max-sm:hidden")}>Explore library <ArrowRight size={14} /></Link>
          <MobileMenuButton open={mobileOpen} onToggle={() => setMobileOpen(!mobileOpen)} />
        </div>
      </div>
    </header>
  );
}
