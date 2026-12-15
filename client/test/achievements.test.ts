import assert from "node:assert/strict";
import { test } from "node:test";
import { achievementSummary } from "../lib/achievements.ts";
import { longestStreak, streak } from "../lib/text.ts";

test("huy hiệu áp dụng cho tiến độ đã lưu và mở đúng mốc", () => {
  const { badges: empty } = achievementSummary({ done: {}, tests: {}, days: [] });
  assert.deepEqual(empty.filter((badge) => badge.earned), []);

  const days = ["2025-01-01", "2025-01-03", "2025-01-05"];
  const done = { "a1-0": true, "a1-1": true, "a1-2": true, "a2-0": true, "a2-1": false };
  const below = achievementSummary({ done, tests: { a1: 69 }, days: days.slice(0, 2) });
  assert.equal(below.completed, 4);
  assert.equal(below.passed, 0);
  assert.deepEqual(below.badges.filter((badge) => badge.earned).map((badge) => badge.id), ["first-lesson"]);

  const reached = achievementSummary({ done: { ...done, "a2-1": true }, tests: { a1: 70 }, days });
  assert.equal(reached.completed, 5);
  assert.equal(reached.passed, 1);
  assert.ok(reached.generalBadges.every((badge) => badge.earned));
  assert.ok(reached.streakBadges.every((badge) => !badge.earned));
});

test("huy hiệu chuỗi đạt đúng các mốc và được giữ sau khi chuỗi hiện tại đã đứt", () => {
  const days = Array.from({ length: 30 }, (_, i) => new Date(Date.UTC(2024, 1, 16 + i)).toISOString().slice(0, 10));
  for (const threshold of [3, 7, 14, 30]) {
    const before = achievementSummary({ done: {}, tests: {}, days: days.slice(0, threshold - 1) });
    const after = achievementSummary({ done: {}, tests: {}, days: days.slice(0, threshold) });
    assert.equal(before.streakBadges.find((badge) => badge.target === threshold)?.earned, false);
    assert.equal(after.streakBadges.find((badge) => badge.target === threshold)?.earned, true);
  }
  const history = [...days].reverse().concat(days[0], "2024-05-19");
  assert.equal(streak(history, new Date(2024, 4, 22)), 0);
  assert.equal(longestStreak(history), 30);
  assert.equal(achievementSummary({ done: {}, tests: {}, days: history }).streakBadges.filter((badge) => badge.earned).length, 4);
});
