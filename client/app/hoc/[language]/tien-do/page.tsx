import type { Metadata } from "next";
import { requireLanguage } from "@/lib/course-page";
import Mascot from "@/components/Mascot";
import ProgressView from "@/components/ProgressView";
import { levelSummaries } from "@/lib/summaries";

export const metadata: Metadata = { title: "Tiến độ của bạn" };

export default async function ProgressPage({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);

  return (
    <div className="wrap">
      <section className="page-heading">
        <h1>Tiến độ của bạn</h1>
        <Mascot pose="celebrating" />
      </section>
      <ProgressView levels={levelSummaries(language.code)} />
    </div>
  );
}
