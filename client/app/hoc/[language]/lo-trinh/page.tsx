import type { Metadata } from "next";
import PaperIcon from "@/components/PaperIcon";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath } from "@/lib/languages";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import RoadmapPath, { RoadmapHero } from "@/components/RoadmapPath";
import { STAGES } from "@/lib/lesson-flow";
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
          <p>Cứ theo thẻ &ldquo;Bạn đang ở đây&rdquo; là đúng đường. {language.placement && <Link href={coursePath(language.code, "/bai-thi/xep-lop")}>Làm bài xếp lớp</Link>}</p>
          <ol className="roadmap-legend" aria-label="Mỗi bài học gồm bốn giai đoạn">
            {STAGES.map((stage) => <li key={stage.key}>{stage.label}</li>)}
          </ol>
          {language.code === "en" && <div className="row button-row"><Link className="btn ghost" href={coursePath(language.code, "/ipa")}>Luyện IPA <PaperIcon name="arrow-right" /></Link></div>}
        </div>
        <Mascot pose="reading" />
      </section>
      <RoadmapHero levels={levels} code={language.code} />
      <RoadmapPath levels={levels} code={language.code} />
    </div>
  );
}
