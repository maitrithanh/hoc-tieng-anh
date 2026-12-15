import assert from "node:assert/strict";
import { test } from "node:test";
import { LEVELS, lessonKey } from "../data/index.ts";
import { nextStudyStep, studyWeek, wordForDate } from "../lib/study-plan.ts";

const levels = LEVELS.map(({ id, lessons }) => ({
  id, lessons: lessons.map((lesson) => ({ id: lesson.id, key: lessonKey(id, lesson.id), title: lesson.t })),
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

test("từ luân phiên theo ngày và mục tiêu tuần tính từ thứ Hai qua ranh giới tháng", () => {
  const words = ["journey", "practice", "habit"];
  assert.equal(wordForDate(words, "1970-01-01"), "journey");
  assert.equal(wordForDate(words, "1970-01-02"), "practice");
  assert.equal(wordForDate(words, "1970-01-04"), "journey");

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
