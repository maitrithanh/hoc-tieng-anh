import assert from "node:assert/strict";
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { parseWord } from "../lib/course-content.ts";
import type { IpaData, Lesson, Level } from "../lib/types.ts";
import { normalizeAnswer, norm, placement, similarity, speakerless, streak } from "../lib/text.ts";


type CatalogLevel = { code: string; lessons: { slug: string; title: string; content: Omit<Lesson, "id" | "t"> }[] };
type Catalog = { courses: { slug: string; ipa?: IpaData; levels: CatalogLevel[] }[] };
const catalogPath = new URL("../../server/storage/app/private/course-catalog.json", import.meta.url);
const catalog: Catalog | undefined = existsSync(catalogPath) ? JSON.parse(readFileSync(catalogPath, "utf8")) : undefined;
const privateContentTest = { skip: catalog ? false : "Cần kho nội dung riêng của Laravel" };
const getLevels = (code: string): Level[] => (catalog?.courses.find((course) => course.slug === code)?.levels ?? []).map((level) => ({
  id: level.code, band: "", name: "", goal: "",
  lessons: level.lessons.map(({ slug, title, content }) => ({ id: Number(slug.slice(level.code.length + 1)) + 1, t: title, ...content })),
}));
const LEVELS = getLevels("en");
const allWords = (code = "en") => getLevels(code).flatMap((level) => level.lessons.flatMap((lesson) => lesson.v.map(parseWord)));
const ipa = catalog?.courses.find(({ slug }) => slug === "en")?.ipa;

test("nội dung bài học đúng định dạng", privateContentTest, () => {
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

test("bài thực hành nối tiếp bài cũ và có đủ bài luyện theo tình huống", privateContentTest, () => {
  for (const code of ["en", "ja", "ko"] as const) {
    for (const level of getLevels(code)) {
      assert.deepEqual(level.lessons.map((lesson) => lesson.id), [1, 2, 3, 4]);
      const firstPractice = code === "en" ? 3 : 2;
      assert.ok(level.lessons.slice(0, firstPractice).every((lesson) => !lesson.scenario));
      assert.ok(level.lessons.slice(firstPractice).every((lesson) => lesson.scenario && lesson.v.length >= 2 && lesson.lq.length >= 2 && lesson.rq.length >= 2 && lesson.w.length >= 2));
      assert.ok(level.lessons.reduce((count, lesson) => count + lesson.q.length + lesson.rq.length, 0) >= 20);
    }
  }
});

test("bảng IPA có 44 ký hiệu và bài nghe dùng các âm trong bảng", privateContentTest, () => {
  assert.ok(ipa);
  const symbols = new Set(ipa.groups.flatMap(({ sounds }) => sounds.map(([symbol]) => symbol)));
  assert.equal(symbols.size, 44);
  for (const pair of ipa.pairs) {
    assert.ok(pair.focus.every((sound) => symbols.has(sound)));
    assert.notEqual(pair.words[0][0], pair.words[1][0]);
    const [first, second] = pair.words.map(([, transcript], index) => transcript.replace(pair.focus[index], "_"));
    assert.equal(first, second);
  }
});

test("bài Nhật và Hàn có nội dung riêng và được chấm bằng đúng bảng chữ", privateContentTest, () => {
  for (const language of ["ja", "ko"] as const) {
    const [intro] = getLevels(language);
    assert.ok(intro.lessons.length >= 2);
    const script = language === "ja" ? /\p{Script=Hiragana}/u : /\p{Script=Hangul}/u;
    for (const lesson of intro.lessons) {
      assert.match(lesson.r, script);
      assert.ok(lesson.q.length && lesson.lq.length && lesson.rq.length);
      for (const [, choices] of [...lesson.q, ...lesson.lq, ...lesson.rq]) {
        assert.equal(new Set(choices.split("|")).size, 3);
      }
    }
    assert.ok(allWords(language).every(({ word, ex }) => word && script.test(ex)));
  }
  assert.equal(normalizeAnswer("お茶をください。", "ja"), "お茶をください");
  assert.equal(similarity("お茶をください。", "水をください。", "ja") < 1, true);
  assert.equal(similarity("물 주세요.", "물 주세요", "ko"), 1);
  assert.equal(similarity("물 주세요.", "차 주세요", "ko") < 1, true);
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
