import { AppRoutes } from "./AppRoutes";
import AppLayout from "./components/layout/AppLayout";
import { useScrollOnNavigate } from "./hooks/useScrollOnNavigate";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { light, toggle } = useTheme();
  useScrollOnNavigate();

  return (
    <AppLayout light={light} onToggleTheme={toggle}>
      <AppRoutes />
    </AppLayout>
  );
}
