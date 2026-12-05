import type { ReactNode } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";

interface AppLayoutProps {
  children: ReactNode;
  light: boolean;
  onToggleTheme: () => void;
}

export default function AppLayout({ children, light, onToggleTheme }: AppLayoutProps) {
  return <div className={`app-shell ${light ? "light-mode" : ""}`}><Header light={light} onToggleTheme={onToggleTheme} />{children}<Footer /></div>;
}
