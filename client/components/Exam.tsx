"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useCourse } from "./CourseContext";
import { coursePath, levelLabel, type LanguageCode } from "@/lib/languages";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { examQuestions, getLevels, findLevel } from "@/data";
import { useProgressActions } from "@/lib/store";
import { placement, shuffle } from "@/lib/text";
import type { Question } from "@/lib/types";
import Mascot from "./Mascot";
import Quiz from "./Quiz";

const PER_LEVEL = 4;

/** id là "xep-lop" hoặc id cấp độ. */
function config(id: string, code: LanguageCode, update: ReturnType<typeof useProgressActions>["update"]) {
  const levels = getLevels(code);
  const level = findLevel(id, code);
  if (!level) {
    return {
      title: "Thi xếp lớp",
      count: levels.length * PER_LEVEL,
      minutes: 12,
      draw: () => levels.flatMap((l) => shuffle(l.lessons.flatMap((x) => x.q)).slice(0, PER_LEVEL)),
      finish(marks: boolean[]): ReactNode {
        const scores = levels.map((_, i) => marks.slice(i * PER_LEVEL, (i + 1) * PER_LEVEL).filter(Boolean).length);
        const at = placement(scores);
        const next = levels[Math.min(at + 1, levels.length - 1)];
        return (
          <>
            <h2>{at < 0 ? "Bạn nên bắt đầu từ A1" : `Trình độ ước tính: ${levels[at].id.toUpperCase()}`}</h2>
            <p>
              Đúng {marks.filter(Boolean).length}/{marks.length}. Theo cấp độ:{" "}
              {scores.map((s, i) => `${levels[i].id.toUpperCase()} ${s}/${PER_LEVEL}`).join(" · ")}.
            </p>
            <p className="ipa">Bài ngắn nên kết quả chỉ để tham khảo.</p>
            <div className="row"><Link className="btn" href={coursePath(code, `/cap-do/${next.id}`)}>Học {next.id.toUpperCase()}</Link></div>
          </>
        );
      },
    };
  }

  const pool = examQuestions(level);
  return {
    title: `Thi cuối cấp độ ${levelLabel(level.id)}`,
    count: Math.min(20, pool.length),
    minutes: 15,
    draw: () => shuffle(pool).slice(0, 20),
    finish(marks: boolean[]): ReactNode {
      const score = marks.filter(Boolean).length;
      const pct = Math.round((score / marks.length) * 100);
      const passed = pct >= 70;
      update((p) => ({ tests: { ...p.tests, [level.id]: Math.max(pct, p.tests[level.id] ?? 0) } }));
      return (
        <div className="exam-result">
          <div>
            <h2>{passed ? "Đạt 🎉" : "Chưa đạt"} – {pct}%</h2>
            <p>Đúng {score}/{marks.length} câu. Cần 70% để đạt. Xem lời giải bên dưới.</p>
          </div>
          {passed && <Mascot pose="celebrating" />}
        </div>
      );
    },
  };
}

export default function Exam({ id }: { id: string }) {
  const { code } = useCourse();
  const { update } = useProgressActions();
  const { title, count, minutes, draw, finish } = config(id, code, update);
  const reduceMotion = useReducedMotion();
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
        <section className="page-heading">
          <div>
            <h1>{title}</h1>
            <p>{count} câu · {minutes} phút. Hết giờ bài tự nộp.</p>
            <button className="btn" onClick={() => setQuestions(draw())}>Bắt đầu</button>
          </div>
          <Mascot pose="exam" />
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
          <m.div
            className="card"
            ref={(el) => el?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "center" })}
            initial={{ opacity: 0.8, y: reduceMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "tween", duration: 0.24, ease: "easeOut" }}
          >
            {report}
          </m.div>
        )}
      </section>
      <Quiz questions={questions} formRef={form} onDone={(_, marks) => setReport(finish(marks))} />
    </div>
  );
}
