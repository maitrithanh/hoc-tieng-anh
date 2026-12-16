"use client";

import Link from "next/link";
import Mascot from "@/components/Mascot";
import PaperIcon from "@/components/PaperIcon";
import StudyIcon from "@/components/StudyIcon";
import { Skeleton } from "@/components/ui/skeleton";
import { readLessonScore } from "@/lib/lesson-flow";
import { useHydrated, useProgress } from "@/lib/store";

type Props = { id: string; title: string; next: { href: string; label: string }; testHref: string; reviewHref: string };

/** Bước cuối của bài: đạt hay chưa, điểm vừa làm, và đúng một việc nên làm tiếp. */
export default function LessonResult({ id, title, next, testHref, reviewHref }: Props) {
  const ready = useHydrated();
  const done = useProgress((p) => Boolean(p.done[id]));
  if (!ready) return <Skeleton style={{ height: 280, borderRadius: 24 }} />;

  const score = readLessonScore(id);
  return (
    <section className="card lesson-result" data-passed={done || undefined} aria-labelledby="lesson-result-title">
      <Mascot className="lesson-result-mascot" pose={done ? "celebrating" : "reading"} />
      <div className="lesson-result-body">
        <h2 id="lesson-result-title">{done ? "Bạn đã hoàn thành bài học!" : "Bài học chưa hoàn thành"}</h2>
        <p>{done
          ? <>Bài “{title}” đã được đánh dấu hoàn thành.{score && <> Lần làm gần nhất: <b>{score.score}/{score.total} câu đúng</b>.</>}</>
          : score
            ? <>Lần làm gần nhất <b>{score.score}/{score.total}</b> câu đúng, chưa đủ 60%. Xem lại bài rồi thử lại để mở bài tiếp theo.</>
            : "Hãy làm bài kiểm tra (đúng từ 60%) để hoàn thành bài này và mở bài tiếp theo."}</p>
        {done && (
          <ul className="lesson-result-checks" role="list">
            {["Học", "Luyện tập", "Kiểm tra"].map((label) => <li key={label}><StudyIcon name="completion" size={20} /> {label}</li>)}
          </ul>
        )}
        <div className="row button-row">
          {done
            ? <Link className="btn" href={next.href}>{next.label} <PaperIcon name="arrow-right" /></Link>
            : <Link className="btn" href={testHref}>Làm bài kiểm tra <PaperIcon name="arrow-right" /></Link>}
          {done
            ? <Link className="btn ghost" href={testHref}>Làm lại bài kiểm tra</Link>
            : <Link className="btn ghost" href={reviewHref}>Xem lại bài học</Link>}
        </div>
      </div>
    </section>
  );
}
