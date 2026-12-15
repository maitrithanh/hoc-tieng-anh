"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { SearchIcon } from "lucide-react";
import { useCourse } from "@/components/CourseContext";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { coursePath, languageNameInSentence, levelLabel } from "@/lib/languages";
import Link from "next/link";
import { useState } from "react";
import { useProgressActions, useHydrated, useProgress } from "@/lib/store";
import { shuffle } from "@/lib/text";
import type { Word } from "@/lib/types";
import Mascot from "./Mascot";
import SayButton from "./SayButton";
import VocabTable from "./VocabTable";

type LevelWord = Word & { level: string };
type Props = { words: LevelWord[]; levels: string[]; cards?: boolean };
const allLevels = "all";

export default function VocabBrowser({ words, levels, cards }: Props) {
  const { code, name, locale } = useCourse();
  const [level, setLevel] = useState("");
  const [query, setQuery] = useState("");
  const hydrated = useHydrated();
  const q = query.trim().toLowerCase();
  const matches = (w: LevelWord) => (!level || w.level === level) && `${w.word} ${w.vi}`.toLowerCase().includes(q);
  const found = words.filter(matches);

  return (
    <div className="wrap">
      <section className="page-heading vocab-heading">
        <h1>Từ vựng</h1>
        <Mascot pose="reading" />
        <div className="vocab-filters">
          <Select value={level || allLevels} onValueChange={(next) => setLevel(next === allLevels ? "" : next)}>
            <SelectTrigger aria-label="Cấp độ">
              <SelectValue>{level ? levelLabel(level) : "Tất cả cấp độ"}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={allLevels}>Tất cả cấp độ</SelectItem>
              {levels.map((l) => <SelectItem key={l} value={l}>{levelLabel(l)}</SelectItem>)}
            </SelectContent>
          </Select>
          <div className="vocab-search">
            <SearchIcon aria-hidden="true" />
            <Input type="search" placeholder={`Tìm từ ${languageNameInSentence(name)} hoặc nghĩa…`} aria-label="Tìm từ" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="button-row">
            <Link className={cards ? "btn ghost" : "btn"} href={coursePath(code, "/tu-vung")}>Danh sách</Link>
            <Link className={cards ? "btn" : "btn ghost"} href={coursePath(code, "/tu-vung/the")}>Flashcard</Link>
          </div>
        </div>
      </section>
      {!cards && (found.length ? <VocabTable words={found} locale={locale} /> : <p>Không tìm thấy từ nào.</p>)}
      {cards && hydrated && <Flashcards words={words} matches={matches} />}
    </div>
  );
}

function Flashcards({ words, matches }: { words: LevelWord[]; matches: (w: LevelWord) => boolean }) {
  const { locale } = useCourse();
  const { update, studied } = useProgressActions();
  const [order, setOrder] = useState(() => shuffle(words));
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  const { known } = useProgress();
  const deck = order.filter((w) => matches(w) && !known[w.word]);
  const w = deck[0];

  if (!w) {
    return (
      <div className="card flash">
        <p>Hết thẻ cần ôn trong bộ này 🎉</p>
        <button
          className="btn"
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
      <m.button
        className="card flash"
        type="button"
        onClick={() => setFlipped(!flipped)}
        whileTap={reduceMotion ? undefined : { scale: 0.985 }}
      >
        <m.span
          className="flash-face"
          key={`${w.word}-${flipped}`}
          initial={{ opacity: 0.55, rotateX: reduceMotion ? 0 : flipped ? -24 : 24 }}
          animate={{ opacity: 1, rotateX: 0 }}
          transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
        >
          {flipped ? (
            <><b>{w.vi}</b><span lang={locale}>{w.ex}</span></>
          ) : (
            <><b lang={locale}>{w.word}</b><span>{w.ipa}</span><span className="ipa">Bấm để lật</span></>
          )}
        </m.span>
      </m.button>
      <div className="row button-row center">
        <SayButton text={w.word} label="🔊 Nghe" voiceLocale={locale === "en-US" ? "en-GB" : undefined} />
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
