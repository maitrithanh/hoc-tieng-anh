"use client";

import { useId, useState, type Ref, type SubmitEvent } from "react";
import { studied, useHydrated } from "@/lib/store";
import { shuffle } from "@/lib/text";
import type { Question } from "@/lib/types";

type Props = {
  questions: Question[];
  submitText?: string;
  formRef?: Ref<HTMLFormElement>;
  onDone?: (score: number, marks: boolean[]) => void;
};

export default function Quiz(props: Props) {
  // Đáp án được xáo ngẫu nhiên nên chỉ dựng ở trình duyệt.
  return useHydrated() ? <QuizForm {...props} /> : <div className="card">Đang tải câu hỏi…</div>;
}

function QuizForm({ questions, submitText = "Nộp bài", formRef, onDone }: Props) {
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
            <legend>{i + 1}. {it.q}</legend>
            {it.options.map((o) => {
              const mark = done ? (o === it.right ? " right" : picked[i] === o ? " wrong" : "") : "";
              return (
                <label className={`opt${mark}`} key={o}>
                  <input
                    type="radio"
                    name={`${name}${i}`}
                    checked={picked[i] === o}
                    onChange={() => setPicked((p) => Object.assign([...p], { [i]: o }))}
                  />
                  {o}
                </label>
              );
            })}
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
      </div>
    </form>
  );
}
