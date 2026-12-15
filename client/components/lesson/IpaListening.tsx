"use client";

import { useRef, useState } from "react";
import { Volume2Icon } from "lucide-react";
import SayButton, { speak } from "@/components/SayButton";
import type { IpaData } from "@/lib/types";
import { useProgressActions } from "@/lib/store";

export default function IpaListening({ pairs }: Pick<IpaData, "pairs">) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const play = useRef<HTMLButtonElement>(null);
  const { studied } = useProgressActions();
  const pair = pairs[index];
  const count = pairs.length;

  function choose(answer: number) {
    if (picked !== null) return;
    setPicked(answer);
    if (answer === pair.answer) setScore((previous) => previous + 1);
    studied();
  }

  function advance() {
    setPicked(null);
    setIndex(index + 1);
    if (index + 1 < count) play.current?.focus();
  }

  if (!pair) return (
    <div className="card ipa-listen-card">
      <p role="status">Bạn nhận ra đúng <strong>{score}/{count}</strong> từ.</p>
      <button className="btn" type="button" onClick={() => { setIndex(0); setScore(0); }}>Nghe lại từ đầu</button>
    </div>
  );

  return (
    <div className="card ipa-listen-card">
      <div className="ipa-listen-heading">
        <span className="tag">Câu {index + 1}/{count}</span>
        <strong>/{pair.focus[0]}/ hay /{pair.focus[1]}/?</strong>
      </div>
      <button type="button" className="btn" ref={play} onClick={() => speak(pair.words[pair.answer][0], 0.93, "en-GB")}>
        <Volume2Icon size={16} aria-hidden="true" /> Nghe từ
      </button>
      <div className="ipa-word-choices" role="group" aria-label="Chọn từ bạn nghe được">
        {pair.words.map(([word, transcription], i) => (
          <button
            key={word}
            type="button"
            className="btn ghost ipa-word-choice"
            data-result={picked === null ? undefined : i === pair.answer ? "right" : i === picked ? "wrong" : undefined}
            disabled={picked !== null}
            onClick={() => choose(i)}
          >
            <span lang="en-GB">{word}</span> <span className="ipa-symbol">/{transcription}/</span>
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="ipa-listen-feedback">
          <p role="status">
            <strong className={picked === pair.answer ? "ok" : "bad"}>{picked === pair.answer ? "Chính xác!" : "Đáp án"}</strong>{" "}
            <span lang="en-GB">{pair.words[pair.answer][0]}</span> /{pair.words[pair.answer][1]}/
          </p>
          <div className="row ipa-listen-actions">
            {pair.words.map(([word]) => <SayButton key={word} text={word} label={word} voiceLocale="en-GB" />)}
            <button type="button" className="btn" onClick={advance}>{index + 1 === count ? "Xem kết quả" : "Câu tiếp theo"} →</button>
          </div>
        </div>
      )}
    </div>
  );
}
