import assert from "node:assert/strict";
import { test } from "node:test";
import { lessonKey } from "../lib/course-content.ts";
import { nextStudyStep, studyWeek } from "../lib/study-plan.ts";

const levels = ["a1", "a2", "b1", "b2", "c1", "c2"].map((id) => ({
  id, lessons: [1, 2, 3, 4].map((number) => ({ id: number, key: lessonKey(id, number), title: `Bài ${number}` })),
}));

test("gợi ý học theo bài đã hoàn thành và kết quả thi", () => {
  assert.equal(nextStudyStep(levels, { done: {}, tests: {} })?.nextLesson, 0);
  const firstLesson = { done: { "a1-0": true }, tests: {} };
  assert.equal(nextStudyStep(levels, firstLesson)?.nextLesson, 1);
  const reordered = [{ ...levels[0], lessons: [...levels[0].lessons].reverse() }];
  const next = nextStudyStep(reordered, firstLesson);
  assert.equal(next?.level.lessons[next.nextLesson].id, levels[0].lessons.at(-1)?.id);
  assert.equal(next?.completed, 1);

  const done = Object.fromEntries(levels[0].lessons.map(({ key }) => [key, true]));
  assert.equal(nextStudyStep(levels, { done, tests: { a1: 69 } })?.nextLesson, -1);
  assert.equal(nextStudyStep(levels, { done, tests: { a1: 70 } })?.level.id, "a2");
  assert.equal(nextStudyStep(levels, { done: { "b2-0": true }, tests: {} })?.level.id, "b2");
  assert.equal(nextStudyStep(levels, { done, tests: { c2: 70 } }), null);
});

test("mục tiêu tuần tính từ thứ Hai qua ranh giới tháng", () => {
  const days = studyWeek("2026-03-01", ["2026-02-22", "2026-02-23", "2026-03-01", "2026-02-23"]);
  assert.equal(days.length, 7);
  assert.equal(days[0].key, "2026-02-23");
  assert.equal(days.at(-1)?.key, "2026-03-01");
  assert.deepEqual(days.filter((day) => day.studied).map((day) => day.key), ["2026-02-23", "2026-03-01"]);
  const monday = studyWeek("2026-03-02", ["2026-03-01", "2026-03-02", "2026-03-05"]);
  assert.equal(monday[0].key, "2026-03-02");
  assert.equal(monday.at(-1)?.key, "2026-03-08");
  assert.deepEqual(monday.filter((day) => day.studied).map((day) => day.key), ["2026-03-02"]);
});

test("kết quả xếp lớp quyết định cấp bắt đầu học", async () => {
  const { placementResult } = await import("../lib/text.ts");
  const ids = levels.map(({ id }) => id);
  const marks = (...scores: number[]) => scores.flatMap((n) => Array.from({ length: 4 }, (_, i) => i < n));
  assert.equal(placementResult(marks(2, 0, 0, 0, 0, 0), ids).start, "a1");
  assert.equal(placementResult(marks(4, 3, 1, 0, 0, 0), ids).start, "b1");
  assert.equal(placementResult(marks(4, 4, 4, 4, 4, 4), ids).start, "c2");

  assert.equal(nextStudyStep(levels, { done: {}, tests: {}, placed: "b1" })?.level.id, "b1");
  assert.equal(nextStudyStep(levels, { done: { "c1-0": true }, tests: {}, placed: "b1" })?.level.id, "c1");
});
