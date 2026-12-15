import type { Metadata } from "next";
import { requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import Link from "next/link";
import BestScore from "@/components/BestScore";
import Mascot from "@/components/Mascot";
import { examQuestions, getLevels } from "@/data";

export const metadata: Metadata = { title: "Bài thi" };

export default async function Exams({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);

  return (
    <div className="wrap">
      <section className="page-heading">
        <h1>Bài thi</h1>
        <Mascot pose="exam" />
      </section>
      <div className="grid">
        {language.placement && <Link className="card" href={coursePath(language.code, "/bai-thi/xep-lop")}><span className="tag">{language.range}</span><h3>Thi xếp lớp</h3><p>24 câu · 12 phút</p></Link>}
        {getLevels(language.code).map((l) => (
          <Link className="card" href={coursePath(language.code, `/bai-thi/${l.id}`)} key={l.id}>
            <span className="tag">{levelLabel(l.id)}</span><h3>Thi cuối cấp độ</h3><p>{Math.min(20, examQuestions(l).length)} câu · 15 phút</p>
            <BestScore level={l.id} />
          </Link>
        ))}
      </div>
    </div>
  );
}
