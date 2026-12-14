import assert from "node:assert/strict";
import { test } from "node:test";
import { achievementSummary } from "../lib/achievements.ts";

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
  assert.ok(reached.badges.every((badge) => badge.earned));
});
