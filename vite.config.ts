import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Set BASE_PATH (e.g. "/PrismUI/") when the site is served from a sub-path, such as GitHub Pages.
  base: process.env.BASE_PATH ?? "/",
  plugins: [react(), tailwindcss()],
});
