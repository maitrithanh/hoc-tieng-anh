"use client";

import * as m from "motion/react-m";
import { Progress } from "@/components/ui/progress";
import { useCourse } from "@/components/CourseContext";
import { coursePath, levelLabel } from "@/lib/languages";
import Link from "next/link";
import { useState } from "react";
import { nextStudyStep, type StudyLevel } from "@/lib/study-plan";
import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated, useProgressActions, useProgress, useToday } from "@/lib/store";
import type { CourseWord } from "@/lib/types";
import PaperIcon from "./PaperIcon";
import SayButton from "./SayButton";
import StudyHabit from "./StudyHabit";
import StudyIcon from "./StudyIcon";
import FlowStages from "./flow/FlowStages";
import { useCourseResource } from "./course/CourseResource";

// Nghĩa và lời mời bấm hoán đổi chỗ bằng mờ + trượt; ẩn hẳn (visibility) sau khi mờ xong để không bị focus/đọc nhầm.
const SHOWN = { opacity: 1, y: 0, visibility: "visible" } as const;
const hidden = (y: number) => ({ opacity: 0, y, transitionEnd: { visibility: "hidden" } }) as const;
const FADE = { duration: 0.25, ease: "easeOut" } as const;

function DailyWord({ word, known }: { word: CourseWord; known: boolean }) {
  const { locale } = useCourse();
  const { update, studied } = useProgressActions();
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="daily-layout">
      <div className="daily-main">
        <p className="daily-term" lang={locale}>{word.word}</p>
        <p className="daily-ipa">{word.ipa} <span>{word.level.toUpperCase()}</span></p>
        <div className="row button-row daily-foot">
          <SayButton text={word.word} label="Nghe" icon="volume" voiceLocale={locale === "en-US" ? "en-GB" : undefined} />
          <button type="button" className="btn ghost" disabled={known} onClick={() => {
            update((p) => ({ known: { ...p.known, [word.word]: true } }));
            studied();
          }}>{known && <PaperIcon name="check" />} Đã thuộc</button>
        </div>
      </div>
      {/* Nghĩa luôn có sẵn trong ô, chỉ bị làm mờ cho tới khi bấm: bố cục không đổi khi mở/đóng. */}
      <button type="button" className="daily-meaning" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
        <m.span className="daily-meaning-body" aria-hidden={!revealed} initial={false} animate={revealed ? SHOWN : hidden(6)} transition={FADE}>
          <span className="daily-meaning-label">Nghĩa tiếng Việt</span>
          <b>{word.vi}</b>
          <span lang={locale}>“{word.ex}”</span>
        </m.span>
        <m.span className="daily-meaning-cta" aria-hidden="true" initial={false} animate={revealed ? hidden(-6) : SHOWN} transition={FADE}>
          <span className="daily-meaning-label">Nghĩa tiếng Việt</span>
          <strong>Xem nghĩa</strong>
        </m.span>
        <span className="sr-only">{revealed ? "Ẩn nghĩa" : "Hiện nghĩa và câu ví dụ"}</span>
      </button>
    </div>
  );
}

export default function StudyToday({ levels }: { levels: StudyLevel[] }) {
  const { code } = useCourse();
  const progress = useProgress();
  const hydrated = useHydrated();
  const today = useToday();
  const { data: word, error: wordError } = useCourseResource<CourseWord | null>(today ? `/api/courses/${code}/daily-word?day=${today}` : null);
  const step = nextStudyStep(levels, progress);
  const nextLesson = step?.level.lessons[step.nextLesson];
  const level = step ? levelLabel(step.level.id) : undefined;
  const href = coursePath(code, step ? (nextLesson ? `/bai/${step.level.id}/${nextLesson.id}` : `/bai-thi/${step.level.id}`) : "/lo-trinh");
  const title = nextLesson?.title ?? (step ? `Thi cuối cấp độ ${level}` : "Ôn lại các bài đã học");
  // Bước hiện tại của hôm nay: chưa học → học; đã học mà chưa thuộc từ của ngày → luyện tập; hết bài cấp độ → kiểm tra; còn lại → xem kết quả.
  const studiedToday = Boolean(today) && progress.days.includes(today);
  const wordKnown = word ? Boolean(progress.known[word.word]) : false;
  const examReady = Boolean(step) && !nextLesson;
  const current = examReady ? 2 : !studiedToday ? 0 : !wordKnown && word ? 1 : 3;
  const jump = (selector: string) => () => document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "center" });
  const stages = [
    { key: "learn", label: "Học", onSelect: jump(".study-next") },
    { key: "practice", label: "Luyện tập", onSelect: jump(".study-word") },
    { key: "test", label: "Kiểm tra", onSelect: jump(".study-next") },
    { key: "result", label: "Kết quả", onSelect: jump(".study-habit") },
  ];

  return (
    <section id="hoc-hom-nay" aria-labelledby="today-title">
      <div className="home-section-heading">
        <h2 id="today-title">Học hôm nay</h2>
        <Link href={coursePath(code, "/tien-do")}>Xem tiến độ <PaperIcon name="arrow-up-right" size={15} /></Link>
      </div>
      {hydrated && <FlowStages stages={stages} current={current} label="Lộ trình học hôm nay" />}
      <div className="study-grid" data-current={hydrated ? current : undefined}>
        {!hydrated ? (
          <article className="card study-next" aria-busy="true">
            <div className="study-card-heading"><Skeleton className="skeleton-title" /></div>
            <Skeleton className="skeleton-line" style={{ width: 80, height: 12, marginBottom: 10 }} />
            <Skeleton className="skeleton-line" style={{ width: "78%", height: 26 }} />
            <Skeleton className="skeleton-line" style={{ height: 8, borderRadius: 999, marginBlock: "18px 22px", width: "70%" }} />
            <Skeleton style={{ width: 150, height: 44, borderRadius: 14, marginTop: "auto" }} />
          </article>
        ) : (
          <article className="card study-next">
            <div className="study-card-heading">
              <h3>{examReady ? "3 · Kiểm tra" : "1 · Học"}</h3>
              <StudyIcon name={nextLesson ? "roadmap" : "test"} size={60} />
            </div>
            <p className="study-step">{step ? (nextLesson ? `${level} · Bài ${step.nextLesson + 1}` : `${level} · Bài thi`) : "Ôn tập"}</p>
            <p className="study-title">{title}</p>
            {step && (
              <div className="study-progress">
                <Progress aria-label={`Bài hoàn thành cấp độ ${level}`} max={step.level.lessons.length} value={step.completed} />
                <span>{step.completed}/{step.level.lessons.length} bài</span>
              </div>
            )}
            <Link className="btn" href={href}>{nextLesson ? "Vào bài học" : step ? "Vào bài thi" : "Xem lộ trình"} <PaperIcon name="arrow-right" /></Link>
          </article>
        )}
        <article className="card study-word">
          <div className="study-card-heading"><h3>2 · Luyện tập · Từ của ngày</h3><StudyIcon name="vocab" size={52} /></div>
          {word === undefined && !wordError && (
            <div className="daily-layout" aria-busy="true">
              <div className="daily-main">
                <Skeleton className="skeleton-line" style={{ width: "70%", height: 32, marginTop: 10 }} />
                <Skeleton className="skeleton-line" style={{ width: "45%", height: 14, marginTop: 10 }} />
                <div className="row daily-foot"><Skeleton style={{ width: 84, height: 44, borderRadius: 14 }} /><Skeleton style={{ width: 112, height: 44, borderRadius: 14 }} /></div>
              </div>
              <div className="daily-meaning"><Skeleton className="skeleton-line" style={{ width: "80%" }} /><Skeleton className="skeleton-line" style={{ width: "55%", marginTop: 10 }} /></div>
            </div>
          )}
          {word && <DailyWord key={`${today}-${word.word}`} word={word} known={Boolean(progress.known[word.word])} />}
        </article>
        <StudyHabit compact allowGoalPrompt />
      </div>
    </section>
  );
}
