"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { recentStudyDays, nextStudyStep, wordForDate, type StudyLevel } from "@/lib/study-plan";
import { studied, update, useProgress } from "@/lib/store";
import { dayKey, streak } from "@/lib/text";
import type { Word } from "@/lib/types";
import SayButton from "./SayButton";
import StudyIcon from "./StudyIcon";

type LevelWord = Word & { level: string };

function subscribeDay(listener: () => void) {
  let timer: number;
  function schedule() {
    window.clearTimeout(timer);
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    timer = window.setTimeout(refresh, midnight.getTime() - Date.now());
  }
  function refresh() {
    listener();
    schedule();
  }
  schedule();
  window.addEventListener("focus", refresh);
  return () => {
    window.clearTimeout(timer);
    window.removeEventListener("focus", refresh);
  };
}

function DailyWord({ word, known }: { word: LevelWord; known: boolean }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <p className="daily-term" lang="en">{word.word}</p>
      <p className="daily-ipa">{word.ipa} <span>{word.level.toUpperCase()}</span></p>
      <div className="row">
        <SayButton text={word.word} label="Nghe" />
        <button type="button" className="btn ghost small" aria-expanded={revealed} aria-controls="daily-meaning" onClick={() => setRevealed(!revealed)}>
          {revealed ? "Ẩn nghĩa" : "Xem nghĩa"}
        </button>
      </div>
      <div className="daily-meaning" id="daily-meaning" hidden={!revealed}>
        <b>{word.vi}</b>
        <p lang="en">{word.ex}</p>
        <button type="button" className="btn small" disabled={known} onClick={() => {
          update((p) => ({ known: { ...p.known, [word.word]: true } }));
          studied();
        }}>{known ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}</button>
      </div>
    </>
  );
}

export default function StudyToday({ levels, words }: { levels: StudyLevel[]; words: LevelWord[] }) {
  const progress = useProgress();
  const today = useSyncExternalStore(subscribeDay, () => dayKey(new Date()), () => "");
  const step = nextStudyStep(levels, progress);
  const hasLesson = step !== null && step.nextLesson >= 0;
  const level = step?.level.id.toUpperCase();
  const href = step ? (hasLesson ? `/bai/${step.level.id}/${step.nextLesson + 1}` : `/bai-thi/${step.level.id}`) : "/lo-trinh";
  const title = step ? (hasLesson ? step.level.lessons[step.nextLesson].title : `Thi cuối cấp độ ${level}`) : "Ôn lại các bài đã học";
  const word = today ? wordForDate(words, today) : undefined;
  const week = today ? recentStudyDays(today, progress.days) : [];
  const count = today ? streak(progress.days, new Date(`${today}T12:00:00`)) : 0;

  return (
    <section id="hoc-hom-nay" aria-labelledby="today-title">
      <div className="home-section-heading">
        <h2 id="today-title">Học hôm nay</h2>
        <Link href="/tien-do">Xem tiến độ <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="study-grid">
        <article className="card study-next">
          <div className="study-card-heading">
            <h3>Gợi ý tiếp theo</h3>
            <StudyIcon name={hasLesson ? "roadmap" : "test"} size={60} />
          </div>
          <p className="study-step">{step ? (hasLesson ? `${level} · Bài ${step.nextLesson + 1}` : `${level} · Bài thi`) : "Ôn tập A1–C2"}</p>
          <p className="study-title">{title}</p>
          {step && (
            <div className="study-progress">
              <progress aria-label={`Bài hoàn thành cấp độ ${level}`} max={step.level.lessons.length} value={step.completed} />
              <span>{step.completed}/{step.level.lessons.length} bài</span>
            </div>
          )}
          <Link className="btn small" href={href}>{hasLesson ? "Vào bài học" : step ? "Vào bài thi" : "Xem lộ trình"} <span aria-hidden="true">→</span></Link>
        </article>
        <article className="card study-word">
          <div className="study-card-heading"><h3>Từ của ngày</h3><StudyIcon name="vocab" size={52} /></div>
          {word && <DailyWord key={`${today}-${word.word}`} word={word} known={Boolean(progress.known[word.word])} />}
        </article>
        <article className="card study-habit">
          <div className="study-card-heading"><h3>Nhịp học</h3><StudyIcon name="progress" size={48} /></div>
          <p className="habit-count"><strong>{count}</strong> ngày liên tiếp</p>
          <ul className="habit-week" role="list" aria-label="7 ngày gần đây">
            {week.map((day) => (
              <li key={day.key} data-studied={day.studied} data-today={day.key === today}>
                <span aria-hidden="true">{day.label}</span>
                <span className="habit-dot" aria-hidden="true">{day.studied ? "✓" : "·"}</span>
                <span className="sr-only">{day.label} {day.key}{day.key === today ? ", hôm nay" : ""}, {day.studied ? "đã học" : "chưa học"}</span>
              </li>
            ))}
          </ul>
          <Link href="/tien-do#achievements-title">Bộ huy hiệu <span aria-hidden="true">↗</span></Link>
        </article>
      </div>
    </section>
  );
}
