import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { DEMOS } from "./src/pages/demos/demoConfig";

// After the build, writes dist/demo/<slug>.html for demos that set `linkPreview`, so link-preview
// crawlers (which do not run scripts) get that page's own title, description and noindex tag.
function demoLinkPreviews(): Plugin {
  const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  return {
    name: "demo-link-previews",
    apply: "build",
    closeBundle() {
      const indexPath = resolve("dist/index.html");
      if (!existsSync(indexPath)) return;
      const base = readFileSync(indexPath, "utf8");
      for (const [slug, demo] of Object.entries(DEMOS)) {
        if (!demo.linkPreview || !demo.pageTitle || !demo.metaDescription) continue;
        const title = esc(demo.pageTitle);
        const description = esc(demo.metaDescription);
        const image = demo.linkPreview.image;
        const html = base
          // Never inherit a sharing image from the main page; one is added below only if this demo sets it.
          .replace(/[ \t]*<meta (?:property|name)="(?:og:image|twitter:image)[^"]*"[^>]*>\r?\n?/g, "")
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${description}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
          .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${description}"`)
          .replace(/(<meta name="twitter:card" content=")[^"]*"/, `$1summary"`)
          .replace(
            "</head>",
            `  <meta name="robots" content="noindex, nofollow" />\n    <meta property="og:url" content="${esc(demo.publicUrl)}" />\n${image ? `    <meta property="og:image" content="${esc(image)}" />\n` : ""}    <link rel="canonical" href="${esc(demo.publicUrl)}" />\n  </head>`,
          );
        mkdirSync(resolve("dist/demo"), { recursive: true });
        writeFileSync(resolve(`dist/demo/${slug}.html`), html);
      }
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), tsconfigPaths(), demoLinkPreviews()],
  build: { outDir: "dist" },
  server: { host: true, port: 8080 },
});
