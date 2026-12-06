import { lazy, Suspense, useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

const HomePage = lazy(() => import("./pages/HomePage"));
const LibraryPage = lazy(() => import("./pages/LibraryPage"));
const DetailPage = lazy(() => import("./pages/DetailPage"));
const TemplatesPage = lazy(() => import("./pages/TemplatesPage"));
const TemplateDetailPage = lazy(() => import("./pages/TemplateDetailPage"));
const DocsPage = lazy(() => import("./pages/DocsPage"));

export default function App() {
  const [light, setLight] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <AppLayout light={light} onToggleTheme={() => setLight(!light)}>
      <Suspense fallback={<main className="route-loading" role="status">Loading page…</main>}>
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
  return <main className="not-found page-width"><span className="eyebrow">404 — NOT FOUND</span><h1>Nothing here<br /><span>but possibility.</span></h1><a href="/" className="button-primary">Back home <ArrowUpRightSmall /></a></main>;
}

function ArrowUpRightSmall() {
  return <span aria-hidden="true">↗</span>;
}
