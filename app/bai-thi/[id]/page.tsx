import type { Metadata } from "next";
import Exam from "@/components/Exam";
import { LEVELS } from "@/data";

export const dynamicParams = false;
export const generateStaticParams = () => ["xep-lop", ...LEVELS.map((l) => l.id)].map((id) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/bai-thi/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: id === "xep-lop" ? "Thi xếp lớp" : `Thi cuối cấp độ ${id.toUpperCase()}` };
}

export default async function ExamPage({ params }: PageProps<"/bai-thi/[id]">) {
  const { id } = await params;
  return <Exam key={id} id={id} />;
}
