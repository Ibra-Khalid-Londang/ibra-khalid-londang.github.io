import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

// GitHub Pages serves static HTML. Authorize only the inline scripts emitted
// for this document, including Next's per-route hydration payloads.
const pages = (await readdir("out", { recursive: true })).filter(file => file.endsWith(".html"));
if (!pages.includes("index.html")) throw new Error("Missing static export");

for (const page of pages) {
  const path = join("out", page);
  const html = await readFile(path, "utf8");
  if (!html.includes("<head>")) throw new Error(`Missing head in ${page}`);
  const hashes = new Set();
  for (const [, attributes, script] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc=/.test(attributes) || !script) continue;
    const digest = createHash("sha256").update(script.replace(/\r\n?/g, "\n")).digest("base64");
    hashes.add(`'sha256-${digest}'`);
  }

  const policy = [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-src 'none'",
    "form-action 'none'",
    "img-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    "script-src 'self' " + [...hashes].join(" "),
  ].join("; ");
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`;
  await writeFile(path, html.replace(/<head>(?:<meta charSet="utf-8"\s*\/?>)?/i, match => match + meta));
}
console.log(`Applied script policies to ${pages.length} HTML files.`);
