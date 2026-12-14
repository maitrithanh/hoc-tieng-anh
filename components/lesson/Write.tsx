"use client";

import { useState } from "react";
import { studied, update, useProgress } from "@/lib/store";
import { norm } from "@/lib/text";
import type { Lesson } from "@/lib/types";

export default function Write({ w, p, id }: Pick<Lesson, "w" | "p"> & { id: string }) {
  const text = useProgress().writing[id] ?? "";
  const count = text.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="stack">
      <div className="card">
        <h3>1. Dịch sang tiếng Anh</h3>
        {w.map(([vi, en]) => <Translate key={vi} vi={vi} answers={en.split("|")} />)}
      </div>
      <div className="card">
        <h3>2. Viết đoạn văn</h3>
        <p>{p[0]}</p>
        <textarea
          aria-label="Bài viết của bạn"
          placeholder="Viết đoạn văn tiếng Anh của bạn tại đây…"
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

function Translate({ vi, answers }: { vi: string; answers: string[] }) {
  const [text, setText] = useState("");
  const [checked, setChecked] = useState<string | null>(null);
  const ok = checked !== null && answers.some((a) => norm(a) === norm(checked));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(text);
        studied();
      }}
    >
      <p><b>{vi}</b></p>
      <div className="row">
        <input type="text" aria-label={vi} placeholder="Nhập câu trả lời bằng tiếng Anh…" autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn small">Kiểm tra</button>
      </div>
      <p role="status">
        {checked !== null &&
          (ok ? (
            <span className="ok">Chính xác!</span>
          ) : (
            <><span className="bad">Chưa khớp.</span> Đáp án gợi ý: {answers[0]}</>
          ))}
      </p>
    </form>
  );
}
