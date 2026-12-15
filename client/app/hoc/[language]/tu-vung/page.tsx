import type { Metadata } from "next";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import CourseVocabulary from "@/components/course/CourseVocabulary";

export const metadata: Metadata = { title: "Từ vựng" };

export default async function Vocabulary({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);

  const levels = await getCourseOutline(language.code);
  return <CourseVocabulary course={language.code} levels={levels.map((l) => l.id)} />;
}
