"use client";

import { Progress } from "@/components/ui/progress";
import Image from "next/image";
import * as m from "motion/react-m";
import { ignite } from "@/lib/motion";
import PaperIcon from "./PaperIcon";
import Link from "next/link";
import { useShallow } from "zustand/react/shallow";
import { useCourse } from "@/components/CourseContext";
import { coursePath } from "@/lib/languages";
import { studyWeek } from "@/lib/study-plan";
import { HabitSkeleton } from "@/components/CourseSkeleton";
import { useHydrated, useProgress, useToday } from "@/lib/store";
import { longestStreak, streak } from "@/lib/text";
import "@/app/study-habit.css";
import WeeklyGoalSetup from "./WeeklyGoalSetup";

const MotionImage = m.create(Image);

export default function StudyHabit({ compact = false, allowGoalPrompt = true }: { compact?: boolean; allowGoalPrompt?: boolean }) {
  const { code } = useCourse();
  const { days, weeklyGoal, goalPromptDismissed } = useProgress(useShallow(({ days, weeklyGoal, goalPromptDismissed }) => ({ days, weeklyGoal, goalPromptDismissed })));
  const today = useToday();
  const current = today ? streak(days, new Date(`${today}T12:00:00`)) : 0;
  const best = longestStreak(days);
  const week = today ? studyWeek(today, days) : [];
  const studied = week.filter((day) => day.studied).length;
  const reached = weeklyGoal !== null && studied >= weeklyGoal;
  const Heading = compact ? "h3" : "h2";
  const ready = useHydrated();

  if (!ready) return <HabitSkeleton compact={compact} />;

  return (
    <article className={`card study-habit${compact ? " study-habit-compact" : ""}`}>
      <div className="habit-streak" data-active={current > 0}>
        <div>
          <Heading>Chuỗi ngày học</Heading>
          <p className="habit-count"><strong>{current}</strong> ngày liên tiếp</p>
          <p className="habit-record">Kỷ lục {best} ngày</p>
        </div>
        <MotionImage className="habit-flame" src="/icons/streak.webp" alt="" width={96} height={96} unoptimized {...(current > 0 ? ignite : {})} />
      </div>
      <div className="habit-goal" data-reached={reached}>
        <div className="habit-goal-field">
          <div className="habit-goal-label">
            <span>Mục tiêu tuần</span>
            {weeklyGoal !== null && <strong>{weeklyGoal} ngày/tuần</strong>}
          </div>
          <WeeklyGoalSetup autoOpen={compact && allowGoalPrompt && !goalPromptDismissed} weeklyGoal={weeklyGoal} />
        </div>
        <ul className="habit-week" role="list" aria-label="Tuần này, từ thứ Hai đến Chủ nhật">
          {week.map((day) => (
            <li key={day.key} data-studied={day.studied} aria-current={day.key === today ? "date" : undefined}>
              <span aria-hidden="true">{day.label}</span>
              <span className="habit-dot" aria-hidden="true">{day.studied && <Image src="/icons/streak.webp" alt="" width={24} height={24} unoptimized />}</span>
              <span className="sr-only">{day.label} {day.key}{day.key === today ? ", hôm nay" : ""}, {day.studied ? "đã học" : "chưa học"}</span>
            </li>
          ))}
        </ul>
        <p className="habit-week-status" role="status">
          {reached ? `Đạt mục tiêu · Đã học ${studied} ngày` : weeklyGoal === null
            ? `Đã học ${studied} ngày tuần này` : `${studied}/${weeklyGoal} ngày học tuần này`}
        </p>
        {weeklyGoal !== null && <Progress aria-label="Tiến độ mục tiêu tuần" max={weeklyGoal} value={Math.min(studied, weeklyGoal)} />}
      </div>
      {compact && <Link className="habit-badges-link" href={coursePath(code, "/tien-do#achievements-title")}>Huy hiệu chuỗi ngày <PaperIcon name="arrow-up-right" size={15} /></Link>}
    </article>
  );
}
