import type { Progress } from "./store";

export function achievementSummary({ done, tests, days }: Pick<Progress, "done" | "tests" | "days">) {
  const completed = Object.values(done).filter(Boolean).length;
  const passed = Object.values(tests).filter((score) => score >= 70).length;
  const badges = [
    { id: "first-lesson", name: "Bước đầu tiên", goal: "Hoàn thành bài học đầu tiên", earned: completed >= 1 },
    { id: "study-days", name: "Giữ nhịp", goal: "Học trong 3 ngày khác nhau", earned: days.length >= 3 },
    { id: "five-lessons", name: "Tiến đều", goal: "Hoàn thành 5 bài học", earned: completed >= 5 },
    { id: "passed-exam", name: "Lên bậc", goal: "Đạt từ 70% ở một bài thi cuối cấp", earned: passed >= 1 },
  ];

  return { completed, passed, badges };
}
