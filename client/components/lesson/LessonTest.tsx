"use client";

import Quiz from "@/components/Quiz";
import StudyIcon from "@/components/StudyIcon";
import { saveLessonScore } from "@/lib/lesson-flow";
import { useProgressActions, useProgress } from "@/lib/store";

const PASS_RATE = 0.6;

export default function LessonTest({ level, lesson, id }: { level: string; lesson: number; id: string }) {
  const { update } = useProgressActions();
  const completed = useProgress((p) => p.done[id]);
  return (
    <div className="stack">
      <p>Đúng từ {PASS_RATE * 100}% trở lên thì bài được đánh dấu hoàn thành. {completed && <b className="ok lesson-correct"><StudyIcon name="completion" size={20} /> Đã hoàn thành bài học</b>}</p>
      <Quiz
        spec={{ kind: "lesson", level, lesson }}
        celebrateAt={PASS_RATE}
        onDone={(score, marks) => {
          saveLessonScore(id, score, marks.length);
          if (score / marks.length >= PASS_RATE) update((p) => ({ done: { ...p.done, [id]: true } }));
        }}
      />
    </div>
  );
}
