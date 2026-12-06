import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { PageLoading } from "./components/feedback/PageLoading";

const HomePage = lazy(() => import("./pages/home/HomePage"));
const LibraryPage = lazy(() => import("./pages/library/LibraryPage"));
const DetailPage = lazy(() => import("./pages/detail/DetailPage"));
const TemplatesPage = lazy(() => import("./pages/templates/TemplatesPage"));
const TemplateDetailPage = lazy(() => import("./pages/template-detail/TemplateDetailPage"));
const DocsPage = lazy(() => import("./pages/docs/DocsPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoading />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/components" element={<LibraryPage />} />
        <Route path="/components/:slug" element={<DetailPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:slug" element={<TemplateDetailPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
