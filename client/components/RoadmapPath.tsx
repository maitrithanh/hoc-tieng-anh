"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { ArrowRightIcon, CheckIcon, MapIcon, PlayIcon, TrophyIcon } from "lucide-react";
import { coursePath, levelLabel } from "@/lib/languages";
import { lessonKey } from "@/lib/course-content";
import ConfirmDialog from "@/components/ConfirmDialog";
import { nextStudyStep } from "@/lib/study-plan";
import { useHydrated, useProgress, useProgressActions } from "@/lib/store";
import type { CourseLevel } from "@/lib/types";
import ExamBadge, { hasLevelBadge } from "@/components/exam/ExamBadge";
import { Skeleton } from "@/components/ui/skeleton";

/** Vị trí đang học: bài tiếp theo của cấp hiện tại (tính cả kết quả thi xếp lớp). lesson = null khi cấp đã học hết bài. */
function useCurrent(levels: CourseLevel[]) {
  const progress = useProgress();
  const step = nextStudyStep(levels.map(({ id, lessons }) => ({ id, lessons: lessons.map((lesson) => ({ id: lesson.id, key: lessonKey(id, lesson.id), title: lesson.t })) })), progress);
  if (!step) return null;
  const level = levels.find((item) => item.id === step.level.id)!;
  return { level, index: levels.indexOf(level), lesson: step.nextLesson >= 0 ? level.lessons[step.nextLesson] : null };
}

export function RoadmapContinue({ levels, code }: { levels: CourseLevel[]; code: string }) {
  const ready = useHydrated();
  const { done } = useProgress();
  const next = useCurrent(levels);
  if (!ready) return <Skeleton style={{ width: 220, height: 48, borderRadius: 14 }} />;
  if (!next) return <Link className="btn" href={coursePath(code as never, "/bai-thi")}>Làm bài thi <ArrowRightIcon aria-hidden="true" /></Link>;
  if (!next.lesson) return <Link className="btn" href={coursePath(code as never, `/bai-thi/${next.level.id}`)}>Làm bài thi cấp {levelLabel(next.level.id)} <ArrowRightIcon aria-hidden="true" /></Link>;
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
  const { update } = useProgressActions();
  const router = useRouter();
  const current = useCurrent(levels);
  const [pending, setPending] = useState<{ href: string; level: number }>();
  const path = (suffix: string) => coursePath(code as never, suffix);
  const next = current?.lesson ? { level: current.level, lesson: current.lesson } : null;
  const currentHref = current ? path(current.lesson ? `/bai/${current.level.id}/${current.lesson.id}` : `/bai-thi/${current.level.id}`) : path("/lo-trinh");

  /** Đi vào cấp cao hơn cấp đang học khi các cấp trước chưa xong: hỏi học đúng lộ trình hay bỏ qua. */
  function guard(event: MouseEvent, href: string, levelIndex: number) {
    if (!ready || !current || levelIndex <= current.index) return;
    const unfinished = levels.slice(0, levelIndex).some((level) => level.lessons.some((lesson) => !done[lessonKey(level.id, lesson.id)]));
    if (!unfinished) return;
    event.preventDefault();
    setPending({ href, level: levelIndex });
  }

  function skipAhead() {
    if (!pending) return;
    const skipped = Object.fromEntries(levels.slice(0, pending.level).flatMap((level) => level.lessons.map((lesson) => [lessonKey(level.id, lesson.id), true])));
    update((p) => ({ done: { ...p.done, ...skipped } }));
    setPending(undefined);
    router.push(pending.href);
  }

  const target = pending ? levels[pending.level] : undefined;

  return (
    <>
    <ol className="path" role="list">
      {levels.map((level, levelIndex) => {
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
                    <Link className="path-lesson" href={path(`/bai/${level.id}/${lesson.id}`)} onClick={(event) => guard(event, path(`/bai/${level.id}/${lesson.id}`), levelIndex)}>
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
                <Link className="path-lesson path-exam" href={path(`/bai-thi/${level.id}`)} onClick={(event) => guard(event, path(`/bai-thi/${level.id}`), levelIndex)}>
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
    <ConfirmDialog open={Boolean(pending)} tone="primary" icon={<MapIcon />}
      title={current ? `Bạn đang học cấp ${levelLabel(current.level.id)}` : "Bạn muốn học thế nào?"}
      cancelText="Học đúng lộ trình" confirmText={target ? `Bỏ qua, học cấp ${levelLabel(target.id)}` : "Bỏ qua"}
      onCancel={() => { setPending(undefined); router.push(currentHref); }}
      onDismiss={() => setPending(undefined)}
      onConfirm={skipAhead}>
      {target && current && (
        <p>Bài này thuộc cấp {levelLabel(target.id)}, cao hơn cấp bạn đang học và các bài trước đó chưa hoàn thành. Học đúng lộ trình sẽ đưa bạn về bài tiếp theo của cấp {levelLabel(current.level.id)}. Nếu bỏ qua, mọi bài từ cấp {levelLabel(levels[0].id)} đến cấp {levelLabel(levels[pending!.level - 1].id)} sẽ được đánh dấu đã hoàn thành.</p>
      )}
    </ConfirmDialog>
    </>
  );
}
