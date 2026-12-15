"use client";

import Link from "next/link";
import { ArrowRightIcon, CheckIcon, PlayIcon, TrophyIcon } from "lucide-react";
import { coursePath, levelLabel } from "@/lib/languages";
import { lessonKey } from "@/lib/course-content";
import { useHydrated, useProgress } from "@/lib/store";
import type { CourseLevel } from "@/lib/types";
import ExamBadge, { hasLevelBadge } from "@/components/exam/ExamBadge";
import { Skeleton } from "@/components/ui/skeleton";

/** Bài đầu tiên chưa hoàn thành, theo thứ tự lộ trình. */
function useNextLesson(levels: CourseLevel[], done: Record<string, boolean>) {
  for (const level of levels) {
    const lesson = level.lessons.find((item) => !done[lessonKey(level.id, item.id)]);
    if (lesson) return { level, lesson };
  }
  return null;
}

export function RoadmapContinue({ levels, code }: { levels: CourseLevel[]; code: string }) {
  const ready = useHydrated();
  const { done } = useProgress();
  const next = useNextLesson(levels, done);
  if (!ready) return <Skeleton style={{ width: 220, height: 48, borderRadius: 14 }} />;
  if (!next) return <Link className="btn" href={coursePath(code as never, "/bai-thi")}>Làm bài thi <ArrowRightIcon aria-hidden="true" /></Link>;
  const started = Object.values(done).some(Boolean);
  return (
    <Link className="btn roadmap-continue" href={coursePath(code as never, `/bai/${next.level.id}/${next.lesson.id}`)}>
      <PlayIcon aria-hidden="true" /> {started ? "Học tiếp" : "Bắt đầu học"}: {next.lesson.t}
    </Link>
  );
}

export default function RoadmapPath({ levels, code }: { levels: CourseLevel[]; code: string }) {
  const ready = useHydrated();
  const { done } = useProgress();
  const next = useNextLesson(levels, done);
  const path = (suffix: string) => coursePath(code as never, suffix);

  return (
    <ol className="path" role="list">
      {levels.map((level) => {
        const finished = level.lessons.filter((item) => done[lessonKey(level.id, item.id)]).length;
        return (
          <li className="path-level" key={level.id}>
            <div className="path-head">
              {hasLevelBadge(level.id) ? <ExamBadge level={level.id} size={64} /> : <span className="tag">{levelLabel(level.id)}</span>}
              <div className="path-head-copy">
                <h2>{level.name}</h2>
                <p>{level.goal}</p>
              </div>
              <div className="path-head-progress">
                {ready ? (
                  <>
                    <span>{finished}/{level.lessons.length} bài</span>
                    <progress max={level.lessons.length} value={finished} aria-label={`Tiến độ cấp ${levelLabel(level.id)}`} />
                  </>
                ) : <Skeleton className="skeleton-line" style={{ width: 90, height: 28 }} />}
              </div>
            </div>
            <ol className="path-lessons" role="list">
              {level.lessons.map((lesson, index) => {
                const isDone = ready && Boolean(done[lessonKey(level.id, lesson.id)]);
                const isNext = ready && next?.level.id === level.id && next.lesson.id === lesson.id;
                return (
                  <li key={lesson.id} data-state={!ready ? "loading" : isDone ? "done" : isNext ? "next" : "todo"}>
                    <Link className="path-lesson" href={path(`/bai/${level.id}/${lesson.id}`)}>
                      <span className="path-node" aria-hidden="true">{isDone ? <CheckIcon /> : index + 1}</span>
                      <span className="path-body">
                        <b>{lesson.t}</b>
                        <span className="path-tags">
                          {lesson.preview && <span className="tag">Học thử miễn phí</span>}
                          {lesson.practice && <span className="tag">Thực hành</span>}
                        </span>
                      </span>
                      <span className="path-go">{isNext ? <>Học tiếp <ArrowRightIcon aria-hidden="true" /></> : <ArrowRightIcon aria-hidden="true" />}</span>
                      {isDone && <span className="sr-only">Đã hoàn thành</span>}
                    </Link>
                  </li>
                );
              })}
              <li data-state="exam">
                <Link className="path-lesson path-exam" href={path(`/bai-thi/${level.id}`)}>
                  <span className="path-node" aria-hidden="true"><TrophyIcon /></span>
                  <span className="path-body"><b>Bài thi cuối cấp {levelLabel(level.id)}</b><span className="path-tags"><span className="tag">{level.examCount} câu</span></span></span>
                  <span className="path-go"><ArrowRightIcon aria-hidden="true" /></span>
                </Link>
              </li>
            </ol>
          </li>
        );
      })}
    </ol>
  );
}
