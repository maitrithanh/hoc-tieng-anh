import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Exam from "@/components/Exam";
import { findLevel, getLevels } from "@/data";
import { requireLanguage } from "@/lib/course-page";
import { levelLabel } from "@/lib/languages";

type Props = PageProps<"/hoc/[language]/bai-thi/[id]">;

export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { language: string } }) {
  const language = requireLanguage(params.language);
  const ids = getLevels(language.code).map((level) => level.id);
  if (language.placement) ids.unshift("xep-lop");
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  return { title: id === "xep-lop" ? "Thi xếp lớp" : `Thi cuối cấp độ ${levelLabel(id)}` };
}

export default async function ExamPage({ params }: Props) {
  const { id, language: code } = await params;
  const language = requireLanguage(code);
  if (id === "xep-lop" ? !language.placement : !findLevel(id, language.code)) notFound();
  return <Exam key={id} id={id} />;
}
