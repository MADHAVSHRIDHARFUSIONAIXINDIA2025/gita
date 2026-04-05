import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, "../../Gita.html");
const outPath = path.resolve(__dirname, "../app/globals.css");

/** 1-based inclusive line ranges: every real <style>…</style> in Gita.html except the JS template literal inside openTopicDetailAcademy (≈11487–11521). */
const STYLE_RANGES = [
  [160, 1096],
  [2327, 2329],
  [3079, 3124],
  [3667, 3681],
  [3873, 3875],
  [4432, 4488],
  [4801, 4914],
  [4978, 5704],
  [6659, 7532],
  [8721, 8781],
  [11598, 11936],
  [12735, 12748],
  [19169, 19265],
];

/**
 * Gita.html <style id="css-sc-rbse"> contains many rules where a selector line ends with "{"
 * and the next line is another selector — no closing "}". Browsers recover; PostCSS does not.
 * Close empty #sc-rbse blocks when the next non-empty line starts a new rule.
 */
function fixScRbseStackedSelectors(css) {
  const lines = css.split("\n");
  const out = [];
  const isScRbseOpen = (line) =>
    /^\s*#sc-rbse\b/.test(line) &&
    /\{\s*$/.test(line) &&
    !/\}/.test(line);

  /** Next non-blank line; skip empty lines and slash-star comments (single- or multi-line). */
  const nextMeaningful = (arr, start) => {
    let j = start;
    while (j < arr.length) {
      const s = arr[j];
      if (/^\s*$/.test(s)) {
        j++;
        continue;
      }
      if (/^\s*\/\*/.test(s)) {
        if (/\*\/\s*$/.test(s)) {
          j++;
          continue;
        }
        j++;
        while (j < arr.length && !/\*\//.test(arr[j])) j++;
        if (j < arr.length) j++;
        continue;
      }
      return arr[j];
    }
    return null;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    out.push(line);
    if (!isScRbseOpen(line)) continue;
    const next = nextMeaningful(lines, i + 1);
    if (next == null) {
      out.push("}");
      continue;
    }
    const nextIsScOpen =
      /^\s*#sc-rbse\b/.test(next) &&
      /\{\s*$/.test(next) &&
      !/\}/.test(next);
    const nextIsOtherHashSelector =
      /^\s*#\w/.test(next) && !/^\s*#sc-rbse\b/.test(next);
    const nextIsAtRule = /^\s*@/.test(next);
    if (nextIsScOpen || nextIsOtherHashSelector || nextIsAtRule) {
      out.push("}");
    }
  }
  return out.join("\n");
}

function stripStyleWrapper(chunk) {
  return chunk
    .replace(/^\s*<style[^>]*>\s*/i, "")
    .replace(/\s*<\/style>\s*$/i, "");
}

const raw = fs.readFileSync(htmlPath, "utf8");
const allLines = raw.split("\n");
const chunks = [];

for (const [start, end] of STYLE_RANGES) {
  const slice = allLines.slice(start - 1, end).join("\n");
  chunks.push(stripStyleWrapper(slice));
}

let css = chunks.join("\n\n").replace(/^\s+/, "");
css = fixScRbseStackedSelectors(css);

fs.writeFileSync(outPath, css, "utf8");
console.log(
  "ranges:",
  STYLE_RANGES.length,
  "bytes:",
  Buffer.byteLength(css, "utf8"),
);
