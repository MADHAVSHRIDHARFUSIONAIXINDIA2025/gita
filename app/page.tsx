import manifest from "@/content/fragments/manifest.json";
import { SectionIsland } from "@/components/sections/SectionIsland";

type FragmentEntry = { file: string; slug: string; comment: string };

export default function HomePage() {
  const entries = manifest as FragmentEntry[];
  return (
    <>
      {entries.map((entry) => (
        <SectionIsland key={entry.file} file={entry.file} />
      ))}
    </>
  );
}
