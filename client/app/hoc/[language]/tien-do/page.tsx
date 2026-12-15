import type { Metadata } from "next";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import ProgressView from "@/components/ProgressView";
import { levelSummaries } from "@/lib/course-content";

export const metadata: Metadata = { title: "Tiến độ của bạn" };

export default async function ProgressPage({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const levels = await getCourseOutline(language.code);

  return (
    <div className="wrap">
      <h1 className="page-title">Tiến độ của bạn</h1>
      <ProgressView levels={levelSummaries(levels)} />
    </div>
  );
}
