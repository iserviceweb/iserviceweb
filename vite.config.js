import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "tailwindcss";

const inlineStylesheetPlugin = () => ({
  name: "inline-generated-stylesheet-and-preload-entry",
  apply: "build",
  enforce: "post",
  generateBundle(_options, bundle) {
    const html = bundle["index.html"];
    if (!html || html.type !== "asset") return;

    const cssAssets = Object.entries(bundle).filter(
      ([fileName, asset]) => fileName.endsWith(".css") && asset.type === "asset",
    );
    const inlinedCss = new Set();

    html.source = String(html.source).replace(
      /<!--[\s\S]*?-->|<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*>/gi,
      (tag) => {
        if (tag.startsWith("<!--")) return tag;

        const href = tag.match(/\bhref=["']([^"']+)["']/i)?.[1];
        const cssAsset = cssAssets.find(([fileName]) => href?.endsWith(fileName));
        if (!cssAsset) return tag;

        inlinedCss.add(cssAsset[0]);
        return `<style>${cssAsset[1].source}</style>`;
      },
    );

    if (cssAssets.length > 0 && inlinedCss.size === 0) {
      throw new Error("Could not find the generated stylesheet link to inline.");
    }

    const htmlSource = String(html.source);
    const entryScriptTag = htmlSource
      .replace(/<!--[\s\S]*?-->/g, "")
      .match(/<script\b[^>]*\btype=["']module["'][^>]*>/i)?.[0];
    const entryScriptSrc = entryScriptTag?.match(/\bsrc=["']([^"']+)["']/i)?.[1];
    if (!entryScriptSrc) {
      throw new Error("Could not find the generated module entry script to preload.");
    }

    const entryPreload = `<link rel="modulepreload" crossorigin href="${entryScriptSrc}">`;
    html.source = htmlSource.replace(entryScriptTag, `${entryPreload}\n${entryScriptTag}`);
    inlinedCss.forEach((fileName) => delete bundle[fileName]);
  },
});

// https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// });


export default defineConfig({
  plugins: [react(), tailwindcss(), inlineStylesheetPlugin()],
  build: {
    // This ensures your assets are cleared and rebuilt correctly
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Optional: Manual chunks can help with those large heroicon sizes
        manualChunks: {
          vendor: ["react", "react-dom", "react-router-dom"],
          ui: ["@headlessui/react", "@heroicons/react"],
        },
      },
    },
  },
});