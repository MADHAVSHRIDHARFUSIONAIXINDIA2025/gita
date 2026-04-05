import fs from "fs";
import path from "path";
import { HtmlIsland } from "@/components/shared/HtmlIsland";

/** One HTML fragment from `content/fragments/` (verbatim Gita.html slice, scripts removed). */
export function SectionIsland({ file }: { file: string }) {
  const fullPath = path.join(process.cwd(), "content", "fragments", file);
  const html = fs.readFileSync(fullPath, "utf8");
  return <HtmlIsland html={html} />;
}
