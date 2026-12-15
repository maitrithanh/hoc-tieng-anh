import type { Metadata } from "next";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath } from "@/lib/languages";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import RoadmapPath, { RoadmapContinue } from "@/components/RoadmapPath";
import "@/app/roadmap.css";

export const metadata: Metadata = { title: "Lộ trình" };

export default async function Roadmap({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const levels = await getCourseOutline(language.code);

  return (
    <div className="wrap">
      <section className="page-heading">
        <div>
          <h1>Lộ trình {language.range}</h1>
          <p>Học lần lượt từ trên xuống. {language.placement && <Link href={coursePath(language.code, "/bai-thi/xep-lop")}>Làm bài xếp lớp</Link>}</p>
          <div className="row button-row">
            <RoadmapContinue levels={levels} code={language.code} />
            {language.code === "en" && <Link className="btn ghost" href={coursePath(language.code, "/ipa")}>Luyện IPA →</Link>}
          </div>
        </div>
        <Mascot pose="reading" />
      </section>
      <RoadmapPath levels={levels} code={language.code} />
    </div>
  );
}
