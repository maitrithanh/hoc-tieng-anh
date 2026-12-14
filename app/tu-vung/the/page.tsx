import type { Metadata } from "next";
import VocabBrowser from "@/components/VocabBrowser";
import { LEVELS, allWords } from "@/data";

export const metadata: Metadata = { title: "Flashcard từ vựng" };

export default function FlashcardPage() {
  return <VocabBrowser words={allWords()} levels={LEVELS.map((l) => l.id)} cards />;
}
