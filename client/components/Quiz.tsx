"use client";

import { useId, useState, type Ref, type SubmitEvent } from "react";
import LessonCelebration from "@/components/lesson/LessonCelebration";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useProgressActions, useHydrated } from "@/lib/store";
import { shuffle } from "@/lib/text";
import type { Question } from "@/lib/types";

type Props = {
  questions: Question[];
  submitText?: string;
  formRef?: Ref<HTMLFormElement>;
  celebrateAt?: number;
  onDone?: (score: number, marks: boolean[]) => void;
};

export default function Quiz(props: Props) {
  // Đáp án được xáo ngẫu nhiên nên chỉ dựng ở trình duyệt.
  return useHydrated() ? <QuizForm {...props} /> : <div className="card">Đang tải câu hỏi…</div>;
}

function QuizForm({ questions, submitText = "Nộp bài", formRef, celebrateAt, onDone }: Props) {
  const { studied } = useProgressActions();
  const name = useId();
  const [items] = useState(() =>
    questions.map(([q, raw, why]) => {
      const options = raw.split("|");
      return { q, why, right: options[0], options: shuffle(options) };
    }),
  );
  const [picked, setPicked] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const score = items.filter((it, i) => picked[i] === it.right).length;

  function submit(e: SubmitEvent) {
    e.preventDefault();
    if (done) return;
    setDone(true);
    studied();
    onDone?.(score, items.map((it, i) => picked[i] === it.right));
  }

  return (
    <form className="stack" ref={formRef} onSubmit={submit}>
      {items.map((it, i) => (
        <div className="card" key={it.q}>
          <fieldset disabled={done}>
            <legend id={`${name}-${i}-question`}>{i + 1}. {it.q}</legend>
            <RadioGroup name={`${name}-${i}`} aria-labelledby={`${name}-${i}-question`} value={picked[i] ?? ""} disabled={done} onValueChange={(answer) => setPicked((p) => Object.assign([...p], { [i]: answer }))}>
              {it.options.map((o, j) => {
                const mark = done ? (o === it.right ? " right" : picked[i] === o ? " wrong" : "") : "";
                const id = `${name}-${i}-${j}`;
                return (
                  <label className={`opt${mark}`} key={o} htmlFor={id}>
                    <RadioGroupItem value={o} id={id} />
                    {o}
                  </label>
                );
              })}
            </RadioGroup>
          </fieldset>
          {done && (
            <p>
              <span className={picked[i] === it.right ? "ok" : "bad"}>
                {picked[i] === it.right ? "Đúng!" : picked[i] ? "Chưa đúng." : "Bạn chưa chọn."}
              </span>{" "}
              {it.why}
            </p>
          )}
        </div>
      ))}
      <div className="row">
        <button className="btn" disabled={done}>{submitText}</button>
        <b role="status">{done && `Bạn đúng ${score}/${items.length} câu.`}</b>
        {done && celebrateAt !== undefined && score / items.length >= celebrateAt && <LessonCelebration mascot />}
      </div>
    </form>
  );
}
