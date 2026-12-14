"use client";

import { useState } from "react";
import Quiz from "@/components/Quiz";
import SayButton from "@/components/SayButton";
import { studied } from "@/lib/store";
import { norm, similarity, speakerless } from "@/lib/text";
import type { Lesson } from "@/lib/types";

export default function Listen({ d, lq }: Pick<Lesson, "d" | "lq">) {
  const lines = d.map(speakerless);
  return (
    <div className="stack">
      <div className="card">
        <h3>1. Nghe và trả lời</h3>
        <p>Nghe 1–2 lần trước khi xem lời thoại.</p>
        <div className="row">
          <SayButton text={lines.join(" ")} label="▶ Nghe" />
          <SayButton text={lines.join(" ")} label="🐢 Nghe chậm" rate={0.7} />
        </div>
        <details>
          <summary>Xem lời thoại</summary>
          {d.map((x) => <p key={x}>{x}</p>)}
        </details>
      </div>
      <Quiz questions={lq} />
      <div className="card">
        <h3>2. Chép chính tả</h3>
        <p>Nghe từng câu rồi gõ lại.</p>
        {lines.slice(0, 3).map((line, i) => <Dictation key={line} answer={line} number={i + 1} />)}
      </div>
    </div>
  );
}

function Dictation({ answer, number }: { answer: string; number: number }) {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const exact = checked !== null && norm(answer) === norm(checked);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(text);
        studied();
      }}
    >
      <div className="row"><SayButton text={answer} label={`🔊 Câu ${number}`} rate={0.8} /></div>
      <div className="row">
        <input type="text" aria-label={`Câu ${number}`} placeholder="Nhập câu tiếng Anh bạn nghe được…" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn small">Kiểm tra</button>
      </div>
      <p role="status">
        {checked !== null && (
          <>
            <span className={exact ? "ok" : "bad"}>
              {exact ? "Chính xác!" : `Đúng khoảng ${Math.round(similarity(answer, checked) * 100)}%.`}
            </span>{" "}
            {!exact && `Đáp án: ${answer}`}
          </>
        )}
      </p>
    </form>
  );
}
