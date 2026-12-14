"use client";

import { useState } from "react";
import SayButton from "@/components/SayButton";
import { studied, useHydrated } from "@/lib/store";
import { similarity, speakerless } from "@/lib/text";

// TypeScript chưa có sẵn kiểu cho Web Speech Recognition.
type Recognition = {
  lang: string;
  onresult: (e: { results: { [i: number]: { [i: number]: { transcript: string } } } }) => void;
  onerror: (e: { error: string }) => void;
  onend: () => void;
  start: () => void;
};

const getRecognition = () => {
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

export default function Speak({ d }: { d: string[] }) {
  const hydrated = useHydrated();
  const supported = hydrated && !!getRecognition();

  return (
    <div className="stack">
      <div className="card">
        <h3>Đọc theo mẫu</h3>
        <p>Nghe mẫu, bấm micro rồi đọc lại. Máy so các từ nó nhận ra với câu mẫu, nên đây là gợi ý luyện tập, không phải chấm phát âm chi tiết.</p>
        {hydrated && !supported ? (
          <div className="warn">Trình duyệt này không hỗ trợ nhận giọng nói. Hãy dùng Chrome hoặc Edge, hoặc tự đọc theo mẫu.</div>
        ) : (
          <p className="ipa">Một số trình duyệt (như Chrome) gửi âm thanh tới máy chủ của hãng để nhận dạng.</p>
        )}
      </div>
      {d.map(speakerless).map((line) => <Sentence key={line} line={line} supported={supported} />)}
    </div>
  );
}

function Sentence({ line, supported }: { line: string; supported: boolean }) {
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<{ pct: number; said: string } | null>(null);

  function record() {
    const SR = getRecognition();
    if (!SR) return;
    const rec = new SR();
    let answered = false;
    rec.lang = "en-US";
    rec.onresult = (e) => {
      answered = true;
      const said = e.results[0][0].transcript;
      setResult({ said, pct: Math.round(similarity(line, said) * 100) });
      setMessage("");
      studied();
    };
    rec.onerror = (e) => {
      answered = true;
      setMessage(e.error === "not-allowed" ? "Bạn cần cho phép dùng micro." : "Chưa nghe được, thử lại nhé.");
    };
    rec.onend = () => {
      setListening(false);
      if (!answered) setMessage("Chưa nghe thấy gì, thử lại nhé.");
    };
    setResult(null);
    setMessage("Đang nghe…");
    setListening(true);
    rec.start();
  }

  return (
    <div className="card">
      <b>{line}</b>
      <div className="row">
        <SayButton text={line} label="🔊 Mẫu" rate={0.85} />
        <button type="button" className="btn small" disabled={!supported || listening} onClick={record}>🎤 Đọc</button>
      </div>
      <p role="status">
        {message}
        {result && (
          <>
            <span className={result.pct >= 80 ? "ok" : "bad"}>{result.pct}%</span> Máy nghe được: “{result.said}”
          </>
        )}
      </p>
    </div>
  );
}
