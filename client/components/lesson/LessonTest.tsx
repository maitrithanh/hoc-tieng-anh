"use client";

import Quiz from "@/components/Quiz";
import { useProgressActions, useProgress } from "@/lib/store";
import type { Question } from "@/lib/types";

const PASS_RATE = 0.6;

export default function LessonTest({ q, id }: { q: Question[]; id: string }) {
  const { update } = useProgressActions();
  const completed = useProgress().done[id];
  return (
    <div className="stack">
      <p>Đúng từ {PASS_RATE * 100}% trở lên thì bài được đánh dấu hoàn thành. {completed && <b className="ok">Đã hoàn thành bài học 🎉</b>}</p>
      <Quiz
        questions={q}
        celebrateAt={PASS_RATE}
        onDone={(score) => {
          if (score / q.length >= PASS_RATE) update((p) => ({ done: { ...p.done, [id]: true } }));
        }}
      />
    </div>
  );
}
