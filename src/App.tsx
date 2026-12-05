import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import HomePage from "./pages/HomePage";
import LibraryPage from "./pages/LibraryPage";
import DetailPage from "./pages/DetailPage";
import TemplatesPage from "./pages/TemplatesPage";
import TemplateDetailPage from "./pages/TemplateDetailPage";
import DocsPage from "./pages/DocsPage";

export default function App() {
  const [light, setLight] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return <AppLayout light={light} onToggleTheme={() => setLight(!light)}><Routes><Route path="/" element={<HomePage />} /><Route path="/components" element={<LibraryPage />} /><Route path="/components/:slug" element={<DetailPage />} /><Route path="/templates" element={<TemplatesPage />} /><Route path="/templates/:slug" element={<TemplateDetailPage />} /><Route path="/docs" element={<DocsPage />} /><Route path="*" element={<main className="not-found page-width"><span className="eyebrow">404 — NOT FOUND</span><h1>Nothing here<br /><span>but possibility.</span></h1><a href="/" className="button-primary">Back home <ArrowUpRightSmall /></a></main>} /></Routes></AppLayout>;
}

function ArrowUpRightSmall() {
  return <span aria-hidden="true">↗</span>;
}
