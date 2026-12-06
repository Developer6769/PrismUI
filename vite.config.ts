import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { siteMetaPlugin } from "./vite/siteMetaPlugin";

// BASE_PATH (e.g. "/PrismUI/") is needed when the site is served from a sub-path, such as GitHub Pages.
// SITE_URL (e.g. "https://example.com") enables sitemap.xml and canonical / social-image tags.
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), siteMetaPlugin(process.env.SITE_URL, base)],
});
