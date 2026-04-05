/**
 * Pulls inline <script> bodies from ../Gita.html (sibling of gita-website/)
 * into public/assets/js/gita-legacy.js for STEP 5 (verbatim behavior).
 *
 * Skips: application/ld+json, empty external-only <script src="..."></script>
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, "..", "..", "Gita.html");
const outPath = path.resolve(__dirname, "..", "public", "assets", "js", "gita-legacy.js");

const DOM_READY_SHIM = `// Shim: Next.js loads this script afterInteractive (after DOMContentLoaded).
// The original site registered a single DOMContentLoaded listener for the mega menu.
(function () {
  var d = document;
  var orig = d.addEventListener.bind(d);
  d.addEventListener = function (type, listener, options) {
    if (type === "DOMContentLoaded" && d.readyState !== "loading") {
      if (typeof listener === "function") {
        queueMicrotask(function () {
          listener.call(d, new Event("DOMContentLoaded"));
        });
      } else if (listener && typeof listener.handleEvent === "function") {
        queueMicrotask(function () {
          listener.handleEvent(new Event("DOMContentLoaded"));
        });
      }
      return;
    }
    return orig(type, listener, options);
  };
})();

`;

function main() {
  if (!fs.existsSync(htmlPath)) {
    console.error("Missing Gita.html at:", htmlPath);
    process.exit(1);
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  const re = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  const bodies = [];
  let m;
  while ((m = re.exec(html)) !== null) {
    const attrs = m[1] ?? "";
    const body = m[2].trim();
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) continue;
    if (/\bsrc\s*=/i.test(attrs) && body.length === 0) continue;
    if (!body) continue;
    bodies.push(body);
  }

  const out =
    "/* Auto-generated from Gita.html — run: npm run extract:gita-js */\n" +
    DOM_READY_SHIM +
    bodies.join("\n\n/* --- chunk --- */\n\n");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, out, "utf8");
  console.log("Wrote", outPath, "(" + bodies.length + " inline scripts, " + out.length + " bytes)");
}

main();
