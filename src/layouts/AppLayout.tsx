import type { ReactNode } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { cn } from "../components/cn";

interface AppLayoutProps {
  children: ReactNode;
  light: boolean;
  onToggleTheme: () => void;
}

export default function AppLayout({ children, light, onToggleTheme }: AppLayoutProps) {
  return (
    <div className={cn("app-shell min-h-screen bg-page text-fg transition-colors duration-200", light && "light-mode")}>
      <Header light={light} onToggleTheme={onToggleTheme} />
      {children}
      <Footer />
    </div>
  );
}
