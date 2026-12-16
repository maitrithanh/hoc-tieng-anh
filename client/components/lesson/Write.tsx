"use client";

import PaperIcon from "@/components/PaperIcon";
import { useCourse } from "@/components/CourseContext";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { languageNameInSentence } from "@/lib/languages";
import { useProgressActions, useProgress } from "@/lib/store";
import { normalizeAnswer } from "@/lib/text";
import type { Lesson } from "@/lib/types";
import { speak } from "@/components/SayButton";
import LessonCelebration from "./LessonCelebration";

export default function Write({ w, p, id }: Pick<Lesson, "w" | "p"> & { id: string }) {
  const { name, locale } = useCourse();
  const { update } = useProgressActions();
  const text = useProgress((p) => p.writing[id]) ?? "";
  const count = Array.from(new Intl.Segmenter(locale, { granularity: "word" }).segment(text)).filter((part) => part.isWordLike).length;

  return (
    <div className="stack">
      <div className="card">
        <h3>1. Dịch sang {languageNameInSentence(name)}</h3>
        {w.map(([vi, en]) => <Translate key={vi} vi={vi} answers={en.split("|")} />)}
      </div>
      <div className="card">
        <h3>2. Viết đoạn văn</h3>
        <p>{p[0]}</p>
        <Textarea
          rows={5}
          aria-label="Bài viết của bạn"
          placeholder={`Viết đoạn văn ${languageNameInSentence(name)} của bạn tại đây…`}
          value={text}
          onChange={(e) => update((s) => ({ writing: { ...s.writing, [id]: e.target.value } }))}
        />
        <p role="status">{count} từ · tự động lưu trên máy bạn</p>
        <details>
          <summary>Xem bài mẫu</summary>
          <p>{p[1]}</p>
        </details>
      </div>
    </div>
  );
}

export function Translate({ vi, answers, audioHint }: { vi: string; answers: string[]; audioHint?: boolean }) {
  const { name, code, locale } = useCourse();
  const { studied } = useProgressActions();
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const ok = checked !== null && answers.some((a) => normalizeAnswer(a, code) === normalizeAnswer(checked, code));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(text);
        studied();
      }}
    >
      {audioHint ? (
        <div className="row lesson-hint-row">
          <b>{vi}</b>
          <button type="button" className="btn ghost" aria-label={`Nghe gợi ý cho ${vi}`} onClick={() => speak(answers[0], 0.85, locale)}>
            <PaperIcon name="volume" size={16} /> Nghe gợi ý
          </button>
        </div>
      ) : <p><b>{vi}</b></p>}
      <div className="row answer-row">
        <Input type="text" aria-label={vi} placeholder={`Nhập câu trả lời bằng ${languageNameInSentence(name)}…`} autoComplete="off" required value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn">Kiểm tra</button>
      </div>
      <p role="status">
        {checked !== null &&
          (ok ? (
            <span className="ok lesson-correct"><LessonCelebration />Chính xác!</span>
          ) : (
            <><span className="bad">Chưa khớp.</span> Đáp án gợi ý: {answers[0]}</>
          ))}
      </p>
    </form>
  );
}
