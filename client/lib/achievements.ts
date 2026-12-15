import type { Progress } from "./store";
import { longestStreak } from "./text.ts";

const streakMilestones = [
  { days: 3, name: "Tia lửa đầu tiên" },
  { days: 7, name: "Giữ lửa" },
  { days: 14, name: "Bền bỉ" },
  { days: 30, name: "Bứt phá" },
];

export function achievementSummary({ done, tests, days }: Pick<Progress, "done" | "tests" | "days">) {
  const completed = Object.values(done).filter(Boolean).length;
  const passed = Object.values(tests).filter((score) => score >= 70).length;
  const bestStreak = longestStreak(days);
  const badges = [
    { id: "first-lesson", name: "Bước đầu tiên", goal: "Hoàn thành bài học đầu tiên", earned: completed >= 1 },
    { id: "study-days", name: "Giữ nhịp", goal: "Học trong 3 ngày khác nhau", earned: new Set(days).size >= 3 },
    { id: "five-lessons", name: "Tiến đều", goal: "Hoàn thành 5 bài học", earned: completed >= 5 },
    { id: "passed-exam", name: "Lên bậc", goal: "Đạt từ 70% ở một bài thi cuối cấp", earned: passed >= 1 },
  ];
  const streakBadges = streakMilestones.map(({ days: target, name }) => ({
    id: `streak-${target}`, name, goal: `Học ${target} ngày liên tiếp`, earned: bestStreak >= target, target,
  }));

  return { completed, passed, bestStreak, generalBadges: badges, streakBadges, badges: [...badges, ...streakBadges] };
}
