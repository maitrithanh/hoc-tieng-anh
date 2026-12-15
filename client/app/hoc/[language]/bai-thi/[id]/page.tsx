import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Exam from "@/components/Exam";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { levelLabel } from "@/lib/languages";
import "@/app/exam.css";

type Props = PageProps<"/hoc/[language]/bai-thi/[id]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: id === "xep-lop" ? "Đánh giá trình độ tiếng Anh" : `Thi cuối cấp độ ${levelLabel(id)}` };
}

export default async function ExamPage({ params }: Props) {
  const { id, language: code } = await params;
  const language = requireLanguage(code);
  const levels = await getCourseOutline(language.code);
  const level = levels.find((entry) => entry.id === id);
  if (id === "xep-lop" ? !language.placement : !level) notFound();
  return <Exam key={id} id={id} levels={levels.map((entry) => entry.id)} count={level?.examCount ?? levels.length * 4} />;
}
