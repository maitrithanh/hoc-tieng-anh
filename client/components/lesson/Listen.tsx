"use client";

import { useCourse } from "@/components/CourseContext";
import { useState } from "react";
import Quiz from "@/components/Quiz";
import SayButton from "@/components/SayButton";
import { Input } from "@/components/ui/input";
import { languageNameInSentence } from "@/lib/languages";
import { useProgressActions } from "@/lib/store";
import { normalizeAnswer, similarity, speakerless } from "@/lib/text";
import LessonCelebration from "./LessonCelebration";

export default function Listen({ d, level, lesson }: { d: string[]; level: string; lesson: number }) {
  const lines = d.map(speakerless);
  return (
    <div className="stack">
      <div className="card">
        <h3>1. Nghe và trả lời</h3>
        <p>Nghe 1–2 lần trước khi xem lời thoại.</p>
        <div className="row button-row">
          <SayButton text={lines.join(" ")} label="Nghe" icon="play" />
          <SayButton text={lines.join(" ")} label="Nghe chậm" icon="turtle" rate={0.7} />
        </div>
        <details>
          <summary>Xem lời thoại</summary>
          {d.map((x) => <p key={x}>{x}</p>)}
        </details>
      </div>
      <Quiz spec={{ kind: "listen", level, lesson }} celebrateAt={1} />
      <div className="card">
        <h3>2. Chép chính tả</h3>
        <p>Nghe từng câu rồi gõ lại.</p>
        {lines.slice(0, 3).map((line, i) => <Dictation key={line} answer={line} number={i + 1} />)}
      </div>
    </div>
  );
}

function Dictation({ answer, number }: { answer: string; number: number }) {
  const { code, name } = useCourse();
  const { studied } = useProgressActions();
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const exact = checked !== null && normalizeAnswer(answer, code) === normalizeAnswer(checked, code);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(text);
        studied();
      }}
    >
      <div className="row"><SayButton text={answer} label={`Câu ${number}`} icon="volume" rate={0.8} /></div>
      <div className="row answer-row">
        <Input type="text" aria-label={`Câu ${number}`} placeholder={`Nhập câu ${languageNameInSentence(name)} bạn nghe được…`} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn">Kiểm tra</button>
      </div>
      <p role="status">
        {checked !== null && (
          <>
            {exact ? (
              <span className="ok lesson-correct"><LessonCelebration />Chính xác!</span>
            ) : (
              <><span className="bad">Đúng khoảng {Math.round(similarity(answer, checked, code) * 100)}%.</span> Đáp án: {answer}</>
            )}
          </>
        )}
      </p>
    </form>
  );
}
