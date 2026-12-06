import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";
import { cn } from "../../utils/cn";

interface AppLayoutProps {
  children: ReactNode;
  light: boolean;
  onToggleTheme: () => void;
}

export default function AppLayout({ children, light, onToggleTheme }: AppLayoutProps) {
  return (
    <div className={cn("min-h-screen bg-page text-fg transition-colors duration-200", light && "light-mode")}>
      <Header light={light} onToggleTheme={onToggleTheme} />
      {children}
      <Footer />
    </div>
  );
}
