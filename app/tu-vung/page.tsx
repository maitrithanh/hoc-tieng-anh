import type { Metadata } from "next";
import VocabBrowser from "@/components/VocabBrowser";
import { LEVELS, allWords } from "@/data";

export const metadata: Metadata = { title: "Từ vựng" };

export default function Vocabulary() {
  return <VocabBrowser words={allWords()} levels={LEVELS.map((l) => l.id)} />;
}
