"use client";

import { useCourse } from "@/components/CourseContext";
import { coursePath, levelLabel } from "@/lib/languages";
import Link from "next/link";
import { useState } from "react";
import { nextStudyStep, type StudyLevel } from "@/lib/study-plan";
import { useHydrated, useProgressActions, useProgress, useToday } from "@/lib/store";
import type { CourseWord } from "@/lib/types";
import SayButton from "./SayButton";
import PlacementOnboarding from "./PlacementOnboarding";
import StudyHabit from "./StudyHabit";
import StudyIcon from "./StudyIcon";
import { useCourseResource } from "./course/CourseResource";

function DailyWord({ word, known }: { word: CourseWord; known: boolean }) {
  const { locale } = useCourse();
  const { update, studied } = useProgressActions();
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <p className="daily-term" lang={locale}>{word.word}</p>
      <p className="daily-ipa">{word.ipa} <span>{word.level.toUpperCase()}</span></p>
      <div className="row button-row">
        <SayButton text={word.word} label="Nghe" voiceLocale={locale === "en-US" ? "en-GB" : undefined} />
        <button type="button" className="btn ghost" aria-expanded={revealed} aria-controls="daily-meaning" onClick={() => setRevealed(!revealed)}>
          {revealed ? "Ẩn nghĩa" : "Xem nghĩa"}
        </button>
      </div>
      <div className="daily-meaning" id="daily-meaning" hidden={!revealed}>
        <b>{word.vi}</b>
        <p lang={locale}>{word.ex}</p>
        <button type="button" className="btn" disabled={known} onClick={() => {
          update((p) => ({ known: { ...p.known, [word.word]: true } }));
          studied();
        }}>{known ? "✓ Đã thuộc" : "Đánh dấu đã thuộc"}</button>
      </div>
    </>
  );
}

export default function StudyToday({ levels }: { levels: StudyLevel[] }) {
  const { code, placement } = useCourse();
  const progress = useProgress();
  const { update } = useProgressActions();
  const hydrated = useHydrated();
  const [leavingForExam, setLeavingForExam] = useState(false);
  const showPlacement = placement && levels.length > 0 && !progress.placementPromptDismissed &&
    progress.days.length === 0 && !Object.values(progress.done).some(Boolean) && !Object.keys(progress.tests).length;
  const today = useToday();
  const { data: word } = useCourseResource<CourseWord | null>(today ? `/api/courses/${code}/daily-word?day=${today}` : null);
  const step = nextStudyStep(levels, progress);
  const nextLesson = step?.level.lessons[step.nextLesson];
  const level = step ? levelLabel(step.level.id) : undefined;
  const href = coursePath(code, step ? (nextLesson ? `/bai/${step.level.id}/${nextLesson.id}` : `/bai-thi/${step.level.id}`) : "/lo-trinh");
  const title = nextLesson?.title ?? (step ? `Thi cuối cấp độ ${level}` : "Ôn lại các bài đã học");

  return (
    <section id="hoc-hom-nay" aria-labelledby="today-title">
      {hydrated && showPlacement && <PlacementOnboarding questionCount={levels.length * 4} onChoose={(choice) => {
        setLeavingForExam(choice === "exam");
        update(() => ({ placementPromptDismissed: true }));
      }} />}
      <div className="home-section-heading">
        <h2 id="today-title">Học hôm nay</h2>
        <Link href={coursePath(code, "/tien-do")}>Xem tiến độ <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="study-grid">
        <article className="card study-next">
          <div className="study-card-heading">
            <h3>Gợi ý tiếp theo</h3>
            <StudyIcon name={nextLesson ? "roadmap" : "test"} size={60} />
          </div>
          <p className="study-step">{step ? (nextLesson ? `${level} · Bài ${step.nextLesson + 1}` : `${level} · Bài thi`) : "Ôn tập"}</p>
          <p className="study-title">{title}</p>
          {step && (
            <div className="study-progress">
              <progress aria-label={`Bài hoàn thành cấp độ ${level}`} max={step.level.lessons.length} value={step.completed} />
              <span>{step.completed}/{step.level.lessons.length} bài</span>
            </div>
          )}
          <Link className="btn" href={href}>{nextLesson ? "Vào bài học" : step ? "Vào bài thi" : "Xem lộ trình"} <span aria-hidden="true">→</span></Link>
        </article>
        <article className="card study-word">
          <div className="study-card-heading"><h3>Từ của ngày</h3><StudyIcon name="vocab" size={52} /></div>
          {word && <DailyWord key={`${today}-${word.word}`} word={word} known={Boolean(progress.known[word.word])} />}
        </article>
        <StudyHabit compact allowGoalPrompt={!showPlacement && !leavingForExam} />
      </div>
    </section>
  );
}
