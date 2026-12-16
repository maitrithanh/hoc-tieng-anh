"use client";

import { Progress } from "@/components/ui/progress";
import PaperIcon from "@/components/PaperIcon";
import * as m from "motion/react-m";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { coursePath, levelLabel } from "@/lib/languages";
import { placementResult, QUESTIONS_PER_LEVEL } from "@/lib/text";
import type { QuizAttempt, QuizResult } from "@/lib/types";
import { useCourse } from "@/components/CourseContext";
import ExamBadge from "./ExamBadge";
import { splitExamPrompt } from "./ExamQuestion";

export default function ExamResults({ id, levels, attempt, result, answers, onRetry }: {
  id: string;
  levels: string[];
  attempt: QuizAttempt;
  result: QuizResult;
  answers: (string | null)[];
  onRetry: () => void;
}) {
  const { code, locale } = useCourse();
  const [review, setReview] = useState<"all" | "missed">("all");
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, []);
  const { score, marks, feedback } = result;
  const placementExam = id === "xep-lop";
  const { scores, reached, start: suggested } = placementResult(marks, levels);
  const badge = placementExam ? levels[Math.max(reached, 0)] : id;
  const percent = Math.round(score / marks.length * 100);
  const title = placementExam
    ? (reached < 0 ? `Bắt đầu từ ${levelLabel(suggested)}` : `Trình độ ước tính ${levelLabel(badge)}`)
    : `${percent >= 70 ? "Đạt" : "Chưa đạt"} ${levelLabel(id)}`;
  const passed = !placementExam && percent >= 70;
  const upLevel = passed ? levels[levels.indexOf(id) + 1] : undefined;
  const next = placementExam ? suggested : upLevel ?? id;
  const reviewedQuestions = attempt.questions.flatMap((item, i) => review === "missed" && marks[i] ? [] : [{ item, i }]);

  return (
    <>
      <m.section className="exam-result-hero" aria-labelledby="exam-result-title" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="exam-result-copy">
          <p className="exam-result-kicker">Kết quả {placementExam ? "xếp lớp" : "bài thi"}</p>
          <h1 id="exam-result-title" ref={heading} tabIndex={-1}>{title}</h1>
          <p className="exam-result-score"><strong>{score}/{marks.length}</strong> câu đúng <span>· {percent}%</span></p>
          <p>{placementExam ? "Kết quả dùng để tham khảo khi chọn cấp độ học." : "Mốc đạt của bài thi là 70%."}</p>
          <div className="exam-result-actions">
            <Link href={coursePath(code, `/cap-do/${next}`)} className="btn">{placementExam || upLevel ? `Học ${levelLabel(next)}` : `Ôn lại ${levelLabel(id)}`}<PaperIcon name="arrow-right" size={17} /></Link>
            {upLevel && <Link href={coursePath(code, `/cap-do/${id}`)} className="btn ghost">Ôn lại {levelLabel(id)}</Link>}
            <button className="btn ghost" type="button" onClick={onRetry}><PaperIcon name="restart" size={16} /> Làm lại</button>
          </div>
        </div>
        <div className="exam-result-badge" aria-hidden="true"><ExamBadge level={badge} size={200} /></div>
      </m.section>

      {placementExam && (
        <section className="exam-level-report" aria-labelledby="exam-level-report-title">
          <h2 id="exam-level-report-title">Điểm theo cấp độ</h2>
          <ul role="list" className="exam-level-grid">
            {levels.map((level, i) => (
              <li key={level} data-reached={i === reached}>
                <span aria-hidden="true"><ExamBadge level={level} size={61} /></span>
                <strong>{levelLabel(level)}</strong>
                <span>{scores[i]}/{QUESTIONS_PER_LEVEL} câu đúng</span>
                <Progress value={scores[i]} max={QUESTIONS_PER_LEVEL} aria-label={`Câu đúng cấp độ ${levelLabel(level)}`} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="exam-review" aria-labelledby="exam-review-title">
        <div className="exam-review-heading">
          <h2 id="exam-review-title">Xem lời giải</h2>
          <div className="exam-review-filters" role="group" aria-label="Lọc câu hỏi">
            <button className="btn ghost" type="button" aria-pressed={review === "all"} onClick={() => setReview("all")}>Tất cả</button>
            <button className="btn ghost" type="button" aria-pressed={review === "missed"} onClick={() => setReview("missed")}>Cần xem lại <span>{marks.length - score}</span></button>
          </div>
        </div>
        {reviewedQuestions.length === 0 && <p className="card">Bạn đã trả lời đúng tất cả câu hỏi.</p>}
        <div className="stack">
          {reviewedQuestions.map(({ item, i }) => {
            const correct = marks[i];
            const answer = answers[i];
            const { question, passage } = splitExamPrompt(item.q);
            const statusIcon = correct ? "check" : answer ? "close" : "help";
            return (
              <details className="exam-review-item" key={i}>
                <summary>
                  <span className="exam-review-number" data-correct={correct}><PaperIcon name={statusIcon} size={16} /> Câu {i + 1}</span>
                  <span>{question}</span>
                  <span className={correct ? "ok" : "bad"}>{correct ? "Đúng" : answer ? "Sai" : "Bỏ trống"}</span>
                </summary>
                {passage && <blockquote className="exam-passage" lang={locale}>{passage}</blockquote>}
                <p>Bạn chọn <strong>{answer ?? "Bỏ trống"}</strong></p>
                <p>Đáp án đúng <strong className="ok">{feedback[i].right}</strong></p>
                {feedback[i].why && <p>{feedback[i].why}</p>}
              </details>
            );
          })}
        </div>
      </section>
    </>
  );
}
