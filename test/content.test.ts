import assert from "node:assert/strict";
import { test } from "node:test";
import { LEVELS, allWords } from "../data/index.ts";
import { norm, placement, similarity, speakerless, streak } from "../lib/text.ts";

test("nội dung bài học đúng định dạng", () => {
  assert.equal(LEVELS.length, 6);
  for (const level of LEVELS) {
    assert.ok(level.lessons.length > 0, `${level.id} chưa có bài`);
    for (const [i, l] of level.lessons.entries()) {
      const at = `${level.id} bài ${i + 1}`;
      for (const v of l.v) assert.equal(v.split("|").length, 4, `${at}: từ sai định dạng ${v}`);
      for (const [q, raw] of [...l.q, ...l.lq, ...l.rq]) {
        const options = raw.split("|");
        assert.equal(options.length, 4, `${at}: cần 4 lựa chọn: ${q}`);
        assert.equal(new Set(options).size, 4, `${at}: trùng lựa chọn: ${q}`);
      }
    }
  }
  const words = allWords().map((w) => w.word);
  assert.equal(new Set(words).size, words.length, "có từ bị trùng");
});

test("so đáp án", () => {
  assert.equal(norm("I'm  fine, thanks!"), "i am fine thanks");
  assert.equal(norm("She doesn’t."), "she does not");
  assert.equal(similarity("I am from Vietnam.", "i am from vietnam"), 1);
  assert.equal(similarity("I am from Vietnam", "I from Vietnam"), 0.75);
  assert.equal(similarity("hello", ""), 0);
  assert.equal(speakerless("Dr. Ha: True."), "True.");
});

test("xếp lớp", () => {
  assert.equal(placement([2, 4, 4, 4, 4, 4]), -1);
  assert.equal(placement([4, 3, 2, 4, 4, 4]), 1);
  assert.equal(placement([4, 4, 4, 4, 4, 4]), 5);
});

test("chuỗi ngày học", () => {
  const now = new Date(2026, 0, 3, 12);
  assert.equal(streak(["2026-01-01", "2026-01-02", "2026-01-03"], now), 3);
  assert.equal(streak(["2026-01-01", "2026-01-02"], now), 2);
  assert.equal(streak(["2026-01-01"], now), 0);
});
