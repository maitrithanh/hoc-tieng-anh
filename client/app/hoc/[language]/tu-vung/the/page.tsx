import type { Metadata } from "next";
import { requireLanguage } from "@/lib/course-page";
import VocabBrowser from "@/components/VocabBrowser";
import { getLevels, allWords } from "@/data";

export const metadata: Metadata = { title: "Flashcard từ vựng" };

export default async function FlashcardPage({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);

  return <VocabBrowser words={allWords(language.code)} levels={getLevels(language.code).map((l) => l.id)} cards />;
}
