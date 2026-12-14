import { readFile, writeFile } from "node:fs/promises";
import { build, loadEnv } from "vite";
import { getSiteUrl, createMetadata } from "./seo.mjs";

const env = loadEnv("production", process.cwd(), ["SITE_URL", "NETLIFY", "URL", "CONTEXT"]);
const url = getSiteUrl(env);
const preview = env.NETLIFY === "true" && env.CONTEXT !== "production";

// Compile React for Node in a temporary directory, never in the published site.
await build({
  configFile: false,
  publicDir: false,
  logLevel: "warn",
  build: {
    ssr: "src/entry-server.tsx",
    outDir: "node_modules/.tmp/portfolio-ssr",
  },
});

const { render, profileSchema } =
  await import("../node_modules/.tmp/portfolio-ssr/entry-server.js");
const template = await readFile("dist/index.html", "utf8");
const metadata = createMetadata(template, url, profileSchema(url), preview);
const html = template
  .replace("</head>", () => metadata + "\n  </head>")
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
await writeFile("dist/index.html", html);

let robots = "User-agent: *\nAllow: /\n";
if (url && !preview) {
  robots += `Sitemap: ${url}sitemap.xml\n`;
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${url}</loc></url>
</urlset>
`,
  );
}
await writeFile("dist/robots.txt", robots);
