"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { LEVELS, findLevel } from "@/data";
import { update } from "@/lib/store";
import { placement, shuffle } from "@/lib/text";
import type { Question } from "@/lib/types";
import Quiz from "./Quiz";

const PER_LEVEL = 4;

/** id là "xep-lop" hoặc id cấp độ. */
function config(id: string) {
  const level = findLevel(id);
  if (!level) {
    return {
      title: "Thi xếp lớp",
      count: LEVELS.length * PER_LEVEL,
      minutes: 12,
      draw: () => LEVELS.flatMap((l) => shuffle(l.lessons.flatMap((x) => x.q)).slice(0, PER_LEVEL)),
      finish(marks: boolean[]): ReactNode {
        const scores = LEVELS.map((_, i) => marks.slice(i * PER_LEVEL, (i + 1) * PER_LEVEL).filter(Boolean).length);
        const at = placement(scores);
        const next = LEVELS[Math.min(at + 1, LEVELS.length - 1)];
        return (
          <>
            <h2>{at < 0 ? "Bạn nên bắt đầu từ A1" : `Trình độ ước tính: ${LEVELS[at].id.toUpperCase()}`}</h2>
            <p>
              Đúng {marks.filter(Boolean).length}/{marks.length}. Theo cấp độ:{" "}
              {scores.map((s, i) => `${LEVELS[i].id.toUpperCase()} ${s}/${PER_LEVEL}`).join(" · ")}.
            </p>
            <p className="ipa">Bài ngắn nên kết quả chỉ để tham khảo.</p>
            <div className="row"><Link className="btn" href={`/cap-do/${next.id}`}>Học {next.id.toUpperCase()}</Link></div>
          </>
        );
      },
    };
  }

  const pool: Question[] = level.lessons.flatMap((x) => [
    ...x.q,
    ...x.rq.map(([q, o, why]): Question => [`Đọc: “${x.r}” — ${q}`, o, why]),
  ]);
  return {
    title: `Thi cuối cấp độ ${level.id.toUpperCase()}`,
    count: Math.min(20, pool.length),
    minutes: 15,
    draw: () => shuffle(pool).slice(0, 20),
    finish(marks: boolean[]): ReactNode {
      const score = marks.filter(Boolean).length;
      const pct = Math.round((score / marks.length) * 100);
      update((p) => ({ tests: { ...p.tests, [level.id]: Math.max(pct, p.tests[level.id] ?? 0) } }));
      return (
        <>
          <h2>{pct >= 70 ? "Đạt 🎉" : "Chưa đạt"} – {pct}%</h2>
          <p>Đúng {score}/{marks.length} câu. Cần 70% để đạt. Xem lời giải bên dưới.</p>
        </>
      );
    },
  };
}

export default function Exam({ id }: { id: string }) {
  const { title, count, minutes, draw, finish } = config(id);
  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [left, setLeft] = useState(minutes * 60);
  const [report, setReport] = useState<ReactNode>(null);
  const form = useRef<HTMLFormElement>(null);
  const running = questions !== null && report === null;

  useEffect(() => {
    if (!running) return;
    const end = Date.now() + minutes * 60_000;
    const timer = setInterval(() => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(s);
      if (!s) form.current?.requestSubmit();
    }, 1000);
    return () => clearInterval(timer);
  }, [running, minutes]);

  if (!questions) {
    return (
      <div className="wrap">
        <section>
          <h1>{title}</h1>
          <p>{count} câu · {minutes} phút. Hết giờ bài tự nộp.</p>
          <button className="btn" onClick={() => setQuestions(draw())}>Bắt đầu</button>
        </section>
      </div>
    );
  }

  return (
    <div className="wrap">
      <section>
        <h1>{title}</h1>
        <div className="timer">
          <span className="tag">⏱ {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}</span>
        </div>
        {report && (
          <div className="card" ref={(el) => el?.scrollIntoView({ behavior: "smooth", block: "center" })}>{report}</div>
        )}
      </section>
      <Quiz questions={questions} formRef={form} onDone={(_, marks) => setReport(finish(marks))} />
    </div>
  );
}
