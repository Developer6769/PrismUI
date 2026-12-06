import type { Plugin } from "vite";
import { components } from "../src/data/components";
import { templates } from "../src/data/templates";

const staticPaths = ["", "components", "templates", "docs"];

/**
 * Adds the metadata that needs an absolute URL. Without SITE_URL it only emits a permissive robots.txt;
 * with it, the build also writes sitemap.xml and adds canonical / social-image tags to index.html.
 */
export function siteMetaPlugin(siteUrl: string | undefined, base: string): Plugin {
  const root = siteUrl ? `${siteUrl.replace(/\/$/, "")}${base}` : undefined;

  return {
    name: "prism-site-meta",
    transformIndexHtml() {
      if (!root) return [];
      return [
        { tag: "link", attrs: { rel: "canonical", href: root }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:url", content: root }, injectTo: "head" },
        { tag: "meta", attrs: { property: "og:image", content: `${root}og-image.png` }, injectTo: "head" },
        { tag: "meta", attrs: { name: "twitter:image", content: `${root}og-image.png` }, injectTo: "head" },
      ];
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `User-agent: *\nAllow: /\n${root ? `\nSitemap: ${root}sitemap.xml\n` : ""}` });
      if (!root) return;
      const paths = [
        ...staticPaths,
        ...components.map((item) => `components/${item.slug}`),
        ...templates.map((item) => `templates/${item.slug}`),
      ];
      const urls = paths.map((path) => `  <url><loc>${root}${path}</loc></url>`).join("\n");
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` });
    },
  };
}
