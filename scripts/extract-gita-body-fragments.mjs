/**
 * Splits Gita.html <body> into HTML fragments (scripts stripped).
 * Inline onclick/style/class preserved for STEP 4 visual parity.
 * STEP 5 will reattach script behavior via React hooks or a legacy bundle.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "../..");
const htmlPath = path.join(root, "Gita.html");
const outDir = path.join(__dirname, "../content/fragments");

const html = fs.readFileSync(htmlPath, "utf8");
const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
if (!bodyMatch) {
  console.error("No <body> found");
  process.exit(1);
}
let body = bodyMatch[1];
body = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");

function slugFromComment(comment) {
  const inner = comment.replace(/<!--\s*=+\s*/, "").replace(/\s*=+\s*-->\s*$/, "").trim();
  return inner
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const markerRe = /<!--\s*=+\s*[^>]+\s*=+\s*-->/g;
const markers = [];
let m;
while ((m = markerRe.exec(body)) !== null) {
  markers.push({ index: m.index, text: m[0], slug: slugFromComment(m[0]) });
}

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const manifest = [];

if (markers.length === 0) {
  const f = "00-full-body.html";
  fs.writeFileSync(path.join(outDir, f), body.trim(), "utf8");
  manifest.push({ file: f, slug: "full-body", comment: "(entire body)" });
} else {
  const firstStart = markers[0].index;
  if (firstStart > 0) {
    const preamble = body.slice(0, firstStart).trim();
    const f = "00-preamble.html";
    fs.writeFileSync(path.join(outDir, f), preamble, "utf8");
    manifest.push({
      file: f,
      slug: "preamble",
      comment: "Before first section marker (cursor, early overlays, etc.)",
    });
  }
  for (let i = 0; i < markers.length; i++) {
    const start = markers[i].index;
    const end = i + 1 < markers.length ? markers[i + 1].index : body.length;
    const chunk = body.slice(start, end).trim();
    const slug = markers[i].slug || `section-${i + 1}`;
    const f = `${String(i + 1).padStart(2, "0")}-${slug}.html`;
    fs.writeFileSync(path.join(outDir, f), chunk, "utf8");
    manifest.push({
      file: f,
      slug,
      comment: markers[i].text.replace(/<!--\s*/, "").replace(/\s*-->/, "").trim(),
    });
  }
}

fs.writeFileSync(
  path.join(outDir, "manifest.json"),
  JSON.stringify(manifest, null, 2),
  "utf8",
);

console.log("fragments:", manifest.length, "→", outDir);
