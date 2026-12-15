"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Cards, Cup, MedalStar, PlayCircle, TickCircle } from "iconsax-react";
import { useCourse } from "@/components/CourseContext";
import Mascot from "@/components/Mascot";
import { Skeleton } from "@/components/ui/skeleton";
import { coursePath, levelLabel } from "@/lib/languages";
import { nextStudyStep, studyWeek, type StudyLevel } from "@/lib/study-plan";
import { useHydrated, useProgress, useToday } from "@/lib/store";
import { streak } from "@/lib/text";

type Mission = { key: string; label: string; hint: string; href: string; icon: typeof PlayCircle; done?: boolean; percent?: number };

/** Đầu trang chủ khóa học: tóm tắt tiến độ và các việc nên làm hôm nay, tính từ tiến độ thật của người học. */
export default function HomeHero({ levels, eyebrow, languageName }: { levels: StudyLevel[]; eyebrow: string; languageName: string }) {
  const { code, placement } = useCourse();
  const progress = useProgress();
  const today = useToday();
  const ready = useHydrated() && today !== "";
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
      icon: PlayCircle,
      done: studiedToday,
      percent: step ? (step.completed / step.level.lessons.length) * 100 : undefined,
    },
    {
      key: "goal",
      label: "Mục tiêu tuần",
      hint: weeklyGoal === null ? "Chưa đặt mục tiêu" : `${Math.min(week, weeklyGoal)}/${weeklyGoal} ngày`,
      href: "#hoc-hom-nay",
      icon: Cup,
      done: weeklyGoal !== null && week >= weeklyGoal,
      percent: weeklyGoal === null ? undefined : (Math.min(week, weeklyGoal) / weeklyGoal) * 100,
    },
    { key: "vocab", label: "Ôn từ vựng", hint: knownCount > 0 ? `${knownCount} từ đã thuộc` : "Lật flashcard", href: href("/tu-vung/the"), icon: Cards },
    ...(placementOpen ? [{ key: "placement", label: "Thi xếp lớp", hint: "Chọn cấp bắt đầu", href: href("/bai-thi/xep-lop"), icon: MedalStar }] : []),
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
            <Link className="btn" href={nextHref}>{started ? "Học tiếp" : "Bắt đầu học"} <ArrowRight aria-hidden="true" size={18} color="currentColor" /></Link>
            <Link className="btn ghost" href={href(placementOpen ? "/bai-thi/xep-lop" : "/lo-trinh")}>{placementOpen ? "Thi xếp lớp" : "Xem lộ trình"}</Link>
          </div>
        </div>
        <div className="dash-orbit">
          <Mascot className="dash-art" pose="journey" eager />
          <ul aria-label="Nhiệm vụ hôm nay">
            {missions.map((mission, i) => {
              const Icon = mission.icon;
              const isDone = ready && mission.done;
              return (
                <li key={mission.key} data-key={mission.key} data-side={spots[i][1] < 50 ? "top" : "bottom"} style={{ "--x": `${spots[i][0]}%`, "--y": `${spots[i][1]}%` } as CSSProperties}>
                  <Link href={mission.href} data-done={isDone ? "true" : undefined}>
                    <span className="dash-node" style={{ "--p": ready ? (mission.percent ?? 0) : 0 } as CSSProperties} data-ring={ready && mission.percent !== undefined ? "true" : undefined}>
                      {isDone ? <TickCircle size={30} variant="Bold" color="currentColor" aria-hidden="true" /> : <Icon size={30} variant="Bold" color="currentColor" aria-hidden="true" />}
                    </span>
                    <span className="dash-caption">
                      <strong>{mission.label}</strong>
                      {ready ? <span>{mission.hint}</span> : <Skeleton style={{ width: 70, height: 10 }} />}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
