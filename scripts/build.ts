// Gera o site em dist/, com o HTML pronto de cada página.
// "--preview" (ou uma prévia da Vercel) aceita dados incompletos e pede aos buscadores para não indexar.
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.join(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const serverDir = path.join(root, "node_modules/.site-server");
const preview = process.argv.includes("--preview") || process.env.VERCEL_ENV === "preview";
const define = { __PREVIEW__: String(preview) };

function stop(title: string, items: string[]): never {
  console.error(`\n${title}\n${items.map((item) => `  - ${item}`).join("\n")}\n`);
  process.exit(1);
}

await build({ define, logLevel: "warn", build: { ssr: "src/entry-server.tsx", outDir: serverDir, emptyOutDir: true, copyPublicDir: false } });
const server: typeof import("../client/src/entry-server.tsx") = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);

const errors = server.checkData();
if (errors.length) stop("Corrija os dados do site:", errors);
const issues = server.checkPublish();
if (!preview && issues.length) stop("O site ainda não pode ser publicado. Falta em client/src/data:", issues);

await build({ define, logLevel: "warn" });

const template = await fs.readFile(path.join(dist, "index.html"), "utf8");
for (const route of [...server.allRoutes(), "/404"]) {
  const html = template.replace("<!--head-->", () => server.headHtml(route)).replace("<!--app-->", () => server.render(route));
  const file = path.join(dist, route === "/404" ? "404.html" : path.join(route, "index.html"));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
}
await fs.writeFile(path.join(dist, "robots.txt"), server.robotsTxt());
if (!preview) await fs.writeFile(path.join(dist, "sitemap.xml"), server.sitemapXml());

console.log(`Site gerado em dist/ (${preview ? "prévia, sem indexação" : "produção"}).`);
if (preview && issues.length) console.log(`Falta para publicar:\n${issues.map((issue) => `  - ${issue}`).join("\n")}`);
