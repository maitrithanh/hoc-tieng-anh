import assert from "node:assert/strict";
import { test } from "node:test";
import { isFreshLearner, recommendLevel, WEEKLY_DAYS } from "../lib/onboarding.ts";

const levels = ["a1", "a2", "b1", "b2", "c1", "c2"];
const empty = { done: {}, tests: {}, known: {}, writing: {}, days: [], weeklyGoal: null, goalPromptDismissed: false, placementPromptDismissed: false, placed: null, onboarded: false, survey: null };

test("cấp đề xuất tăng theo trình độ tự đánh giá và luôn nằm trong khóa", () => {
  assert.deepEqual(["never", "few", "basic", "fluent"].map((e) => recommendLevel(e as "never", levels)), ["a1", "a1", "a2", "b2"]);
  assert.equal(recommendLevel("fluent", ["nhap-mon"]), "nhap-mon");
  assert.equal(recommendLevel("fluent", ["a1", "a2"]), "a2");
  assert.equal(recommendLevel("never", []), null);
});

test("thời lượng mỗi ngày đổi ra mục tiêu tuần hợp lệ", () => {
  for (const days of Object.values(WEEKLY_DAYS)) assert.ok(days >= 1 && days <= 7);
});

test("chỉ người học hoàn toàn mới bị đưa tới trang khảo sát", () => {
  assert.equal(isFreshLearner(empty), true);
  assert.equal(isFreshLearner({ ...empty, onboarded: true }), false);
  assert.equal(isFreshLearner({ ...empty, done: { "a1-1": true } }), false);
  assert.equal(isFreshLearner({ ...empty, days: ["2026-01-01"] }), false);
  assert.equal(isFreshLearner({ ...empty, placed: "a2" }), false);
});
