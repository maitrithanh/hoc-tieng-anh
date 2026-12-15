import type { Metadata } from "next";
import { ArrowRightIcon, Clock3Icon, ListChecksIcon } from "lucide-react";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import Link from "next/link";
import BestScore from "@/components/BestScore";
import ExamBadge from "@/components/exam/ExamBadge";
import Mascot from "@/components/Mascot";
import "@/app/exam.css";

export const metadata: Metadata = { title: "Bài thi" };

export default async function Exams({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const levels = await getCourseOutline(language.code);

  return (
    <div className="wrap exam-page">
      <section className="page-heading">
        <div><h1>Bài thi</h1><p>Đánh giá trình độ hoặc kiểm tra kiến thức theo cấp độ.</p></div>
        <Mascot pose="exam" />
      </section>
      {language.placement && (
        <section className="exam-intro exam-feature" aria-labelledby="exam-feature-title">
          <div className="exam-intro-copy">
            <h2 id="exam-feature-title">Đánh giá trình độ tiếng Anh</h2>
            <p>Nhận huy hiệu A1–C2 và gợi ý cấp độ để bắt đầu học.</p>
            <div className="exam-facts">
              <span><ListChecksIcon size={16} aria-hidden="true" />{levels.length * 4} câu</span>
              <span><Clock3Icon size={16} aria-hidden="true" />12 phút</span>
            </div>
            <Link className="btn" href={coursePath(language.code, "/bai-thi/xep-lop")}>Xem bài đánh giá <ArrowRightIcon size={17} aria-hidden="true" /></Link>
          </div>
          <div className="exam-feature-badges" aria-hidden="true">
            <ExamBadge level="a1" size={103} />
            <ExamBadge level="c2" size={136} />
            <ExamBadge level="b2" size={103} />
          </div>
        </section>
      )}
      <h2 className="exam-catalog-title">Bài thi theo cấp độ</h2>
      <div className="grid exam-catalog-grid">
        {levels.map((l) => (
          <Link className="card exam-catalog-card" href={coursePath(language.code, `/bai-thi/${l.id}`)} key={l.id}>
            <span aria-hidden="true"><ExamBadge level={l.id} size={92} /></span>
            <div><h3>Thi {levelLabel(l.id)}</h3><p>{l.examCount} câu · 15 phút</p><BestScore level={l.id} /></div>
            <span className="exam-catalog-go" aria-hidden="true"><ArrowRightIcon size={16} /></span>
          </Link>
        ))}
      </div>
    </div>
  );
}
