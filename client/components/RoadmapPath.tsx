"use client";

import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import Link from "next/link";
import * as m from "motion/react-m";
import { reveal, ripple } from "@/lib/motion";
import { useReducedMotion } from "motion/react";
import { useRouter } from "next/navigation";
import { Fragment, useState, type MouseEvent } from "react";
import PaperIcon from "@/components/PaperIcon";
import StudyIcon from "@/components/StudyIcon";
import { coursePath, levelLabel } from "@/lib/languages";
import { lessonKey } from "@/lib/course-content";
import { getLessonThumbnail } from "@/lib/lesson-art";
import ConfirmDialog from "@/components/ConfirmDialog";
import { nextStudyStep } from "@/lib/study-plan";
import { useHydrated, useProgress, useProgressActions } from "@/lib/store";
import type { CourseLevel } from "@/lib/types";
import ExamBadge, { hasLevelBadge } from "@/components/exam/ExamBadge";
import { Skeleton } from "@/components/ui/skeleton";

/** Khóa v2 chia mỗi cấp thành các cụm 5 bài (có nhiệm vụ tích hợp cuối cụm); cấp ngắn hơn thì không chia. */
const CLUSTER = 5;

/** Vị trí đang học: bài tiếp theo của cấp hiện tại (tính cả kết quả thi xếp lớp). lesson = null khi cấp đã học hết bài. */
function useCurrent(levels: CourseLevel[]) {
  const progress = useProgress();
  const step = nextStudyStep(levels.map(({ id, lessons }) => ({ id, lessons: lessons.map((lesson) => ({ id: lesson.id, key: lessonKey(id, lesson.id), title: lesson.t })) })), progress);
  if (!step) return null;
  const level = levels.find((item) => item.id === step.level.id)!;
  return { level, index: levels.indexOf(level), lesson: step.nextLesson >= 0 ? level.lessons[step.nextLesson] : null };
}

/** Thẻ "Bạn đang ở đây": cấp hiện tại, bài kế tiếp, một nút chính và tiến độ toàn lộ trình. */
export function RoadmapHero({ levels, code }: { levels: CourseLevel[]; code: string }) {
  const ready = useHydrated();
  const done = useProgress((p) => p.done);
  const next = useCurrent(levels);
  if (!ready) return <Skeleton style={{ width: "100%", height: 132, borderRadius: 24 }} />;
  const total = levels.reduce((sum, level) => sum + level.lessons.length, 0);
  const finished = levels.reduce((sum, level) => sum + level.lessons.filter((lesson) => done[lessonKey(level.id, lesson.id)]).length, 0);
  const started = finished > 0;
  const cta = !next
    ? { href: coursePath(code as never, "/bai-thi"), text: "Làm bài thi", where: "Bạn đã học hết lộ trình", sub: "Làm bài thi để xem trình độ hiện tại." }
    : !next.lesson
      ? { href: coursePath(code as never, `/bai-thi/${next.level.id}`), text: `Làm bài thi cấp ${levelLabel(next.level.id)}`, where: `Cấp ${levelLabel(next.level.id)}: ${next.level.name}`, sub: "Bạn đã học hết bài, còn bài kiểm tra cuối cấp." }
      : { href: coursePath(code as never, `/bai/${next.level.id}/${next.lesson.id}`), text: started ? "Học tiếp" : "Bắt đầu học", where: `Cấp ${levelLabel(next.level.id)}: ${next.level.name}`, sub: `Bài ${next.level.lessons.indexOf(next.lesson) + 1}: ${next.lesson.t}` };
  return (
    <m.section className="roadmap-hero" aria-label="Bạn đang ở đây" {...reveal(0)}>
      <div className="roadmap-hero-copy">
        <span className="roadmap-hero-kicker"><span className="roadmap-here" aria-hidden="true" />Bạn đang ở đây</span>
        <h2>{cta.where}</h2>
        <p>{cta.sub}</p>
      </div>
      <div className="roadmap-hero-side">
        <div className="roadmap-hero-progress">
          <span>{finished}/{total} bài toàn lộ trình</span>
          <Progress max={total} value={finished} aria-label="Tiến độ toàn lộ trình" />
        </div>
        <Link className="btn roadmap-continue" href={cta.href}><PaperIcon name="play" /> {cta.text}</Link>
      </div>
    </m.section>
  );
}

export default function RoadmapPath({ levels, code }: { levels: CourseLevel[]; code: string }) {
  const ready = useHydrated();
  const still = useReducedMotion();
  const done = useProgress((p) => p.done);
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
        const state = !current || levelIndex < current.index ? "past" : levelIndex === current.index ? "current" : "future";
        return (
          <m.li className="path-level" data-state={state} key={level.id} {...reveal(levelIndex)}>
            <details open={state === "current"}>
              <summary className="path-head">
                {hasLevelBadge(level.id) ? <ExamBadge level={level.id} size={state === "current" ? 64 : 44} /> : <span className="tag">{levelLabel(level.id)}</span>}
                <div className="path-head-copy">
                  <h2>{level.name}</h2>
                  <p>{state === "current" ? level.goal : state === "past" ? "Đã qua cấp này" : "Chưa tới: vẫn có thể học trước"}</p>
                  <span className="path-trail" aria-hidden="true">
                    {level.lessons.map((lesson) => <i key={lesson.id} data-done={ready && Boolean(done[lessonKey(level.id, lesson.id)])} />)}
                    <i className="path-trail-end" />
                  </span>
                </div>
                <div className="path-head-progress">
                  {ready ? (
                    <>
                      <span>{finished}/{level.lessons.length} bài</span>
                      <Progress max={level.lessons.length} value={finished} aria-label={`Tiến độ cấp ${levelLabel(level.id)}`} />
                    </>
                  ) : <Skeleton className="skeleton-line" style={{ width: 90, height: 28 }} />}
                  <span className="path-toggle"><span className="path-toggle-closed">Xem bài</span><span className="path-toggle-open">Thu gọn</span></span>
                </div>
              </summary>
              <ol className="path-lessons" role="list">
                {level.lessons.map((lesson, index) => {
                  const isDone = ready && Boolean(done[lessonKey(level.id, lesson.id)]);
                  const isNext = ready && next?.level.id === level.id && next.lesson.id === lesson.id;
                  const thumbnail = getLessonThumbnail(code, level.id, lesson.id);
                  const cluster = level.lessons.length > CLUSTER && index % CLUSTER === 0
                    ? level.lessons.slice(index, index + CLUSTER) : null;
                  return (
                    <Fragment key={lesson.id}>
                    {cluster && (
                      <li className="path-cluster" data-state="cluster">
                        <b>Cụm {index / CLUSTER + 1}</b>
                        <span>{ready ? `${cluster.filter((item) => done[lessonKey(level.id, item.id)]).length}/${cluster.length} bài` : `${cluster.length} bài`}</span>
                      </li>
                    )}
                    <li data-state={!ready ? "loading" : isDone ? "done" : isNext ? "next" : "todo"}>
                      <Link className={thumbnail ? "path-lesson path-lesson-illustrated" : "path-lesson"} href={path(`/bai/${level.id}/${lesson.id}`)} onClick={(event) => guard(event, path(`/bai/${level.id}/${lesson.id}`), levelIndex)}>
                        <span className="path-lesson-media" aria-hidden="true">
                          <span className="path-node">{isNext && !still && <m.span className="path-ripple" {...ripple} />}{isDone ? <StudyIcon name="completion" size={26} /> : index + 1}</span>
                          {thumbnail && <Image className="path-thumbnail" src={thumbnail} width={320} height={180} alt="" loading="lazy" unoptimized />}
                        </span>
                        <span className="path-body">
                          <b>{lesson.t}</b>
                          <span className="path-tags">
                            {lesson.preview && <span className="tag">Học thử miễn phí</span>}
                            {lesson.practice && <span className="tag">Thực hành</span>}
                          </span>
                        </span>
                        <span className="path-go">{isNext && "Học tiếp"}<PaperIcon name="arrow-right" /></span>
                        {isDone && <span className="sr-only">Đã hoàn thành</span>}
                      </Link>
                    </li>
                    </Fragment>
                  );
                })}
                <li data-state="exam">
                  <Link className="path-lesson path-exam" href={path(`/bai-thi/${level.id}`)} onClick={(event) => guard(event, path(`/bai-thi/${level.id}`), levelIndex)}>
                    <span className="path-node" aria-hidden="true"><StudyIcon name="goal-trophy" size={27} /></span>
                    <span className="path-body"><span className="path-milestone">Cột mốc cuối cấp</span><b>Kiểm tra cuối cấp {levelLabel(level.id)}</b><span className="path-tags"><span className="tag">{level.examCount} câu</span><span className="tag">Đạt 70% để lên cấp</span></span></span>
                    <span className="path-go"><PaperIcon name="arrow-right" /></span>
                  </Link>
                </li>
              </ol>
            </details>
          </m.li>
        );
      })}
    </ol>
    <ConfirmDialog open={Boolean(pending)} tone="primary" icon={<StudyIcon name="roadmap" size={32} />}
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
