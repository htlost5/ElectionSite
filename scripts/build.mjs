import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, relative, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "about.html", "record-2024.html"];
const outputFolders = ["xodia", "pagehub"];
const sourceUrl = process.env.PUBLIC_SITE_URL?.trim();
let publicBase = null;

if (sourceUrl) {
  let parsed;
  try {
    parsed = new URL(sourceUrl.endsWith("/") ? sourceUrl : `${sourceUrl}/`);
  } catch {
    throw new Error("PUBLIC_SITE_URL must be an absolute HTTPS URL.");
  }
  if (parsed.protocol !== "https:" || parsed.search || parsed.hash) {
    throw new Error("PUBLIC_SITE_URL must use HTTPS and must not contain a query or fragment.");
  }
  publicBase = parsed;
}

function attr(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function pagePath(file) {
  return file === "index.html" ? "" : file;
}

function addPublicSeo(html, file) {
  if (!publicBase) return html;
  const canonical = new URL(pagePath(file), publicBase).href;
  const shareImage = new URL("assets/images/brand-mark.jpg", publicBase).href;
  const tags = [
    `  <link rel="canonical" href="${attr(canonical)}">`,
    `  <meta property="og:url" content="${attr(canonical)}">`,
    `  <meta property="og:image" content="${attr(shareImage)}">`
  ].join("\n");
  return html.replace("</head>", `${tags}\n</head>`);
}

for (const folder of outputFolders) {
  const destination = join(root, "dist", folder);
  await rm(destination, { recursive: true, force: true });
  await mkdir(destination, { recursive: true });
  for (const file of pages) {
    const html = await readFile(join(root, file), "utf8");
    await writeFile(join(destination, file), addPublicSeo(html, file), "utf8");
  }
  await cp(join(root, "assets"), join(destination, "assets"), { recursive: true });

  const sitemap = publicBase
    ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((file) => `  <url><loc>${attr(new URL(pagePath(file), publicBase).href)}</loc></url>`).join("\n")}\n</urlset>\n`
    : null;
  const robots = ["User-agent: *", "Allow: /", ...(publicBase ? [`Sitemap: ${new URL("sitemap.xml", publicBase).href}`] : [])].join("\n") + "\n";
  await writeFile(join(destination, "robots.txt"), robots, "utf8");
  if (sitemap) await writeFile(join(destination, "sitemap.xml"), sitemap, "utf8");
}

const emitted = await readdir(join(root, "dist"));
if (outputFolders.some((folder) => !emitted.includes(folder))) {
  throw new Error("Expected Xodia and PageHub build folders were not created.");
}
const mode = publicBase ? `SEO URLs based on ${publicBase.href}` : "destination URL not set; canonical, og:url, og:image and sitemap.xml are omitted";
console.log(`Built ${pages.length} pages for Xodia and PageHub. ${mode}.`);
