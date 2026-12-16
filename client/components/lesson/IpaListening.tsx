"use client";

import * as m from "motion/react-m";
import { affirm } from "@/lib/motion";
import { useRef, useState } from "react";
import PaperIcon from "@/components/PaperIcon";
import SayButton, { speak } from "@/components/SayButton";
import type { IpaData } from "@/lib/types";
import { Progress } from "@/components/ui/progress";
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
    const next = pairs[index + 1];
    if (!next) return;
    play.current?.focus();
    speak(next.words[next.answer][0], 0.93, "en-GB"); // bấm "Câu tiếp theo" là một cử chỉ của người dùng nên được phép tự phát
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
      <Progress value={index + (picked !== null ? 1 : 0)} max={count} aria-label="Tiến độ nghe" />
      <button type="button" className="btn" ref={play} onClick={() => speak(pair.words[pair.answer][0], 0.93, "en-GB")}>
        <PaperIcon name="volume" size={16} /> Nghe từ
      </button>
      <div className="ipa-word-choices" role="group" aria-label="Chọn từ bạn nghe được">
        {pair.words.map(([word, transcription], i) => (
          <m.button
            key={word}
            type="button"
            className="btn ghost ipa-word-choice"
            data-result={picked === null ? undefined : i === pair.answer ? "right" : i === picked ? "wrong" : undefined}
            disabled={picked !== null}
            onClick={() => choose(i)}
            {...(picked !== null && i === pair.answer ? affirm : {})}
          >
            <span lang="en-GB">{word}</span> <span className="ipa-symbol">/{transcription}/</span>
          </m.button>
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
            <button type="button" className="btn" onClick={advance}>{index + 1 === count ? "Xem kết quả" : "Câu tiếp theo"} <PaperIcon name="arrow-right" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
