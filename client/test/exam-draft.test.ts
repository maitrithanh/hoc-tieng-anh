import assert from "node:assert/strict";
import test from "node:test";
import { choose, createDraft, goTo, parseDraft, remainingSeconds, toggleMark, unansweredCount } from "../lib/exam-draft.ts";
import type { QuizAttempt } from "../lib/types.ts";

const attempt = { id: "a1", questions: [{ q: "1", options: ["x", "y"] }, { q: "2", options: ["x", "y"] }] } as unknown as QuizAttempt;

test("tạo bản nháp: chưa trả lời câu nào, hạn theo số giây", () => {
  const draft = createDraft(attempt, 60, 1000);
  assert.equal(draft.deadline, 61_000);
  assert.deepEqual(draft.answers, [null, null]);
  assert.equal(unansweredCount(draft), 2);
});

test("chọn đáp án, sang câu khác, đánh dấu xem lại", () => {
  let draft = choose(createDraft(attempt, 60), "y");
  draft = toggleMark(goTo(draft, 1));
  assert.deepEqual(draft.answers, ["y", null]);
  assert.deepEqual(draft.marked, [1]);
  assert.deepEqual(toggleMark(draft).marked, []);
});

test("đọc lại bản nháp: hợp lệ thì giữ, hỏng/hết giờ/sai đề thì bỏ", () => {
  const draft = createDraft(attempt, 60, 1000);
  const text = JSON.stringify(draft);
  assert.deepEqual(parseDraft(text, 2000), draft);
  assert.equal(parseDraft(text, 100_000), undefined);
  assert.equal(parseDraft("{hỏng", 2000), undefined);
  assert.equal(parseDraft(null), undefined);
  assert.equal(parseDraft(JSON.stringify({ ...draft, answers: [null] }), 2000), undefined);
});

test("thời gian còn lại không âm và làm tròn lên", () => {
  assert.equal(remainingSeconds(10_500, 10_000), 1);
  assert.equal(remainingSeconds(5000, 10_000), 0);
});
