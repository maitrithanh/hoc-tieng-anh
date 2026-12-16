"use client";

import { Progress } from "@/components/ui/progress";
import { useCourse } from "@/components/CourseContext";
import { coursePath, levelLabel } from "@/lib/languages";
import Link from "next/link";
import * as m from "motion/react-m";
import { reveal } from "@/lib/motion";
import type { levelSummaries } from "@/lib/course-content";
import ExamBadge, { hasLevelBadge } from "@/components/exam/ExamBadge";
import { Skeleton } from "@/components/ui/skeleton";
import { useHydrated, useProgress } from "@/lib/store";

const MotionLink = m.create(Link);

export default function LevelCards({ levels }: { levels: ReturnType<typeof levelSummaries> }) {
  const { code } = useCourse();
  const done = useProgress((p) => p.done);
  const ready = useHydrated();
  return (
    <div className="grid level-grid">
      {levels.map((l, i) => {
        const count = l.lessonKeys.length;
        const finished = l.lessonKeys.filter((key) => done[key]).length;
        return (
          <MotionLink className="card level-card" href={coursePath(code, `/cap-do/${l.id}`)} key={l.id} {...reveal(i)}>
            <div className="level-card-head">
              <ExamBadge level={l.id} size={64} />
              <div>
                {!hasLevelBadge(l.id) && <span className="tag">{levelLabel(l.id)}{levelLabel(l.id) !== l.band && ` · ${l.band}`}</span>}
                <h3>{l.name}</h3>
              </div>
            </div>
            <p>{l.goal}</p>
            <div className="level-card-progress">
              {ready ? (
                <>
                  <Progress max={count} value={finished} aria-label={`Tiến độ ${l.id}`} />
                  <p className="ipa">{finished}/{count} bài</p>
                </>
              ) : <Skeleton className="skeleton-line" style={{ height: 34 }} />}
            </div>
          </MotionLink>
        );
      })}
    </div>
  );
}
