import type { Metadata } from "next";
import GrammarBrowser from "@/components/GrammarBrowser";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";

export const metadata: Metadata = { title: "Ngữ pháp" };

export default async function Grammar({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  return <GrammarBrowser levels={await getCourseOutline(language.code)} />;
}
