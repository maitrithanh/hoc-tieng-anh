"use client";

import Quiz from "@/components/Quiz";
import { update, useProgress } from "@/lib/store";
import type { Question } from "@/lib/types";

export default function LessonTest({ q, id }: { q: Question[]; id: string }) {
  const completed = useProgress().done[id];
  return (
    <div className="stack">
      <p>Đúng từ 60% trở lên thì bài được đánh dấu hoàn thành. {completed && <b className="ok">Đã hoàn thành bài học 🎉</b>}</p>
      <Quiz
        questions={q}
        onDone={(score) => {
          if (score / q.length >= 0.6) update((p) => ({ done: { ...p.done, [id]: true } }));
        }}
      />
    </div>
  );
}
