"use client";

import Link from "next/link";
import { useState } from "react";
import { studied, update, useHydrated, useProgress } from "@/lib/store";
import { shuffle } from "@/lib/text";
import type { Word } from "@/lib/types";
import SayButton from "./SayButton";
import VocabTable from "./VocabTable";

type LevelWord = Word & { level: string };
type Props = { words: LevelWord[]; levels: string[]; cards?: boolean };

export default function VocabBrowser({ words, levels, cards }: Props) {
  const [level, setLevel] = useState("");
  const [query, setQuery] = useState("");
  const hydrated = useHydrated();
  const q = query.trim().toLowerCase();
  const matches = (w: LevelWord) => (!level || w.level === level) && `${w.word} ${w.vi}`.toLowerCase().includes(q);
  const found = words.filter(matches);

  return (
    <div className="wrap">
      <section>
        <h1>Từ vựng</h1>
        <div className="row">
          <select aria-label="Cấp độ" value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="">Tất cả cấp độ</option>
            {levels.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
          <input type="search" placeholder="Tìm từ tiếng Anh hoặc nghĩa…" aria-label="Tìm từ" value={query} onChange={(e) => setQuery(e.target.value)} />
          <Link className={`btn ${cards ? "ghost" : ""}`} href="/tu-vung">Danh sách</Link>
          <Link className={`btn ${cards ? "" : "ghost"}`} href="/tu-vung/the">Flashcard</Link>
        </div>
      </section>
      {!cards && (found.length ? <VocabTable words={found} /> : <p>Không tìm thấy từ nào.</p>)}
      {cards && hydrated && <Flashcards words={words} matches={matches} />}
    </div>
  );
}

function Flashcards({ words, matches }: { words: LevelWord[]; matches: (w: LevelWord) => boolean }) {
  const [order, setOrder] = useState(() => shuffle(words));
  const [flipped, setFlipped] = useState(false);
  const { known } = useProgress();
  const deck = order.filter((w) => matches(w) && !known[w.word]);
  const w = deck[0];

  if (!w) {
    return (
      <div className="card flash">
        <p>Hết thẻ cần ôn trong bộ này 🎉</p>
        <button
          className="btn small"
          onClick={() =>
            update((p) => {
              const next = { ...p.known };
              words.filter(matches).forEach((x) => delete next[x.word]);
              return { known: next };
            })
          }
        >
          Ôn lại từ đầu
        </button>
      </div>
    );
  }

  return (
    <>
      <p className="ipa">Còn {deck.length} thẻ</p>
      <button className="card flash" onClick={() => setFlipped(!flipped)}>
        {flipped ? (
          <><b>{w.vi}</b><span>{w.ex}</span></>
        ) : (
          <><b>{w.word}</b><span>{w.ipa}</span><span className="ipa">Bấm để lật</span></>
        )}
      </button>
      <div className="row center">
        <SayButton text={w.word} label="🔊 Nghe" />
        <button
          className="btn ghost"
          onClick={() => {
            setOrder((o) => [...o.filter((x) => x !== w), w]);
            setFlipped(false);
          }}
        >
          Ôn lại
        </button>
        <button
          className="btn"
          onClick={() => {
            update((p) => ({ known: { ...p.known, [w.word]: true } }));
            studied();
            setFlipped(false);
          }}
        >
          Đã thuộc
        </button>
      </div>
    </>
  );
}
