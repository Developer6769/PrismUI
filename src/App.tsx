import { lazy, Suspense, useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import { useTheme } from "./hooks/useTheme";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

const HomePage = lazy(() => import("./pages/HomePage"));
const LibraryPage = lazy(() => import("./pages/LibraryPage"));
const DetailPage = lazy(() => import("./pages/DetailPage"));
const TemplatesPage = lazy(() => import("./pages/TemplatesPage"));
const TemplateDetailPage = lazy(() => import("./pages/TemplateDetailPage"));
const DocsPage = lazy(() => import("./pages/DocsPage"));

export default function App() {
  const { light, toggle } = useTheme();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname, location.hash]);

  return (
    <AppLayout light={light} onToggleTheme={toggle}>
      <Suspense fallback={<main className="grid min-h-[65vh] place-items-center text-[12.32px] text-[var(--muted)]" role="status">Loading page…</main>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/components" element={<LibraryPage />} />
          <Route path="/components/:slug" element={<DetailPage />} />
          <Route path="/templates" element={<TemplatesPage />} />
          <Route path="/templates/:slug" element={<TemplateDetailPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AppLayout>
  );
}

function NotFound() {
  useDocumentTitle("Page not found");
  return <main className="not-found page-width flex min-h-[520px] flex-col items-start justify-center"><span className="eyebrow">404 — NOT FOUND</span><h1>Nothing here<br /><span>but possibility.</span></h1><Link to="/" className="button-primary mt-2.5">Back home <ArrowUpRightSmall /></Link></main>;
}

function ArrowUpRightSmall() {
  return <span aria-hidden="true">↗</span>;
}
