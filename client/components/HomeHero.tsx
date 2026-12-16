"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { useCourse } from "@/components/CourseContext";
import Mascot from "@/components/Mascot";
import PaperIcon from "@/components/PaperIcon";
import StudyIcon, { type StudyIconName } from "@/components/StudyIcon";
import { Skeleton } from "@/components/ui/skeleton";
import { coursePath, levelLabel } from "@/lib/languages";
import { nextStudyStep, studyWeek, type StudyLevel } from "@/lib/study-plan";
import { useHydrated, useProgress, useToday } from "@/lib/store";
import * as m from "motion/react-m";
import { dashPop, dashRings } from "@/lib/motion";
import { useHoverCapable } from "@/lib/use-hover-capable";
import { streak } from "@/lib/text";

type Mission = { key: string; label: string; hint: string; href: string; icon: StudyIconName; done?: boolean; percent?: number };

/** Đầu trang chủ khóa học: tóm tắt tiến độ và các việc nên làm hôm nay, tính từ tiến độ thật của người học. */
const MotionLink = m.create(Link);

/** Chú thích hiện khi rê chuột/focus: trượt từ phía ngoài vào. */
const caption = (offset: number) => ({ rest: { opacity: 0, y: offset }, hover: { opacity: 1, y: 0 } });

export default function HomeHero({ levels, eyebrow, languageName }: { levels: StudyLevel[]; eyebrow: string; languageName: string }) {
  const { code, placement } = useCourse();
  const progress = useProgress();
  const today = useToday();
  const ready = useHydrated() && today !== "";
  const canHover = useHoverCapable();
  const href = (path: string) => coursePath(code, path);

  const { days, weeklyGoal, known, done, tests, placed } = progress;
  const studiedToday = days.includes(today);
  const current = ready ? streak(days, new Date(`${today}T12:00:00`)) : 0;
  const week = ready ? studyWeek(today, days).filter((day) => day.studied).length : 0;
  const knownCount = Object.values(known).filter(Boolean).length;
  const doneCount = Object.values(done).filter(Boolean).length;

  const step = nextStudyStep(levels, progress);
  const nextLesson = step?.level.lessons[step.nextLesson];
  const nextHref = href(step ? (nextLesson ? `/bai/${step.level.id}/${nextLesson.id}` : `/bai-thi/${step.level.id}`) : "/lo-trinh");
  const started = doneCount > 0 || days.length > 0;
  const placementOpen = placement && !placed && !started && Object.keys(tests).length === 0;

  const missions: Mission[] = [
    {
      key: "learn",
      label: "Bài tiếp theo",
      hint: nextLesson ? nextLesson.title : step ? "Bài thi cuối cấp" : "Ôn lại các bài đã học",
      href: nextHref,
      icon: "read",
      done: studiedToday,
      percent: step ? (step.completed / step.level.lessons.length) * 100 : undefined,
    },
    {
      key: "goal",
      label: "Mục tiêu tuần",
      hint: weeklyGoal === null ? "Chưa đặt mục tiêu" : `${Math.min(week, weeklyGoal)}/${weeklyGoal} ngày`,
      href: "#hoc-hom-nay",
      icon: "goal-trophy",
      done: weeklyGoal !== null && week >= weeklyGoal,
      percent: weeklyGoal === null ? undefined : (Math.min(week, weeklyGoal) / weeklyGoal) * 100,
    },
    { key: "vocab", label: "Ôn từ vựng", hint: knownCount > 0 ? `${knownCount} từ đã thuộc` : "Lật flashcard", href: href("/tu-vung/the"), icon: "vocab" },
    ...(placementOpen ? [{ key: "placement", label: "Thi xếp lớp", hint: "Chọn cấp bắt đầu", href: href("/bai-thi/xep-lop"), icon: "test" as const }] : []),
  ];
  // Các nút nằm ở các góc quanh hình chim (giữ nguyên hình cũ); 3 nhiệm vụ thì bỏ góc dưới trái.
  const spots = missions.length > 3 ? [[6, 16], [94, 16], [6, 86], [94, 86]] : [[6, 16], [94, 16], [94, 86]];

  const lead = !ready ? "Mỗi ngày một bài là đủ." : studiedToday ? "Bạn đã học hôm nay. Giữ nhịp này nhé!"
    : current > 0 ? `Chuỗi ${current} ngày đang chờ bạn, học một bài để giữ lửa.` : "Bắt đầu bằng một bài ngắn hôm nay.";

  return (
    <>
      <div className="dash-hero">
        <div className="dash-copy">
          <p className="dash-eyebrow">{eyebrow}</p>
          <h1>Học {languageName},<br /><span>mỗi ngày một chút.</span></h1>
          <p className="dash-lead" role="status">{lead}</p>
          <ul className="dash-stats" aria-label="Tóm tắt tiến độ">
            {ready ? (
              <>
                <li><strong>{current}</strong> ngày liên tiếp</li>
                <li><strong>{doneCount}</strong> bài đã xong</li>
                <li><strong>{knownCount}</strong> từ đã thuộc</li>
              {placed && <li>Bắt đầu từ{" "}<strong className="dash-level">{levelLabel(placed)}</strong></li>}
              </>
            ) : [0, 1, 2].map((i) => <li key={i}><Skeleton style={{ width: 92, height: 18 }} /></li>)}
          </ul>
          <div className="row button-row">
            <Link className="btn" href={nextHref}>{started ? "Học tiếp" : "Bắt đầu học"} <PaperIcon name="arrow-right" /></Link>
            <Link className="btn ghost" href={href(placementOpen ? "/bai-thi/xep-lop" : "/lo-trinh")}>{placementOpen ? "Thi xếp lớp" : "Xem lộ trình"}</Link>
          </div>
        </div>
        <div className="dash-orbit">
          <m.span className="dash-rings" aria-hidden="true" {...dashRings} />
          <Mascot className="dash-art" pose="journey" eager />
          <ul aria-label="Nhiệm vụ hôm nay">
            {missions.map((mission, i) => {
              const isDone = ready && mission.done;
              return (
                <li key={mission.key} data-key={mission.key} data-side={spots[i][1] < 50 ? "top" : "bottom"} style={{ "--x": `${spots[i][0]}%`, "--y": `${spots[i][1]}%` } as CSSProperties}>
                  <MotionLink href={mission.href} data-done={isDone ? "true" : undefined} {...(canHover ? { initial: "rest", whileHover: "hover", whileFocus: "hover" } : {})}>
                    <m.span className="dash-node" style={{ "--p": ready ? (mission.percent ?? 0) : 0 } as CSSProperties} data-ring={ready && mission.percent !== undefined ? "true" : undefined} {...dashPop(i)} whileHover={{ y: -3, scale: 1.04, transition: { duration: 0.18 } }}>
                      <StudyIcon name={isDone ? "completion" : mission.icon} size={46} loading="eager" />
                    </m.span>
                    <m.span className="dash-caption" variants={canHover ? caption(spots[i][1] < 50 ? -6 : 6) : undefined}>
                      <strong>{mission.label}</strong>
                      {ready ? <span>{mission.hint}</span> : <Skeleton style={{ width: 70, height: 10 }} />}
                    </m.span>
                  </MotionLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
