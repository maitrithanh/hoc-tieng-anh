"use client";

import DetailsIcon from "@/components/DetailsIcon";
import { Progress } from "@/components/ui/progress";
import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import PaperIcon from "@/components/PaperIcon";
import { useCourse } from "@/components/CourseContext";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { coursePath, languageNameInSentence, levelLabel } from "@/lib/languages";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useProgressActions, useHydrated, useProgress } from "@/lib/store";
import { shuffle } from "@/lib/text";
import type { Word } from "@/lib/types";
import ExamBadge, { hasLevelBadge } from "./exam/ExamBadge";
import Mascot from "./Mascot";
import SayButton from "./SayButton";
import StudyIcon from "./StudyIcon";
import VocabTable from "./VocabTable";

type LevelWord = Word & { level: string; topic?: string };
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
    <div>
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
            <PaperIcon name="search" />
            <Input type="search" placeholder={`Tìm từ ${languageNameInSentence(name)} hoặc nghĩa…`} aria-label="Tìm từ" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="button-row">
            <Link className={cards ? "btn ghost" : "btn"} href={coursePath(code, "/tu-vung")}>Danh sách</Link>
            <Link className={cards ? "btn" : "btn ghost"} href={coursePath(code, "/tu-vung/the")}>Flashcard</Link>
          </div>
        </div>
      </section>
      {!cards && (found.length ? <TopicList words={found} searching={q !== ""} /> : <p>Không tìm thấy từ nào.</p>)}
      {cards && hydrated && <Flashcards words={words} matches={matches} level={level} setLevel={setLevel} levels={levels} />}
    </div>
  );
}

/** Danh sách theo cấp độ rồi đến chủ đề; mỗi chủ đề thu gọn để không bị ngợp. */
function TopicList({ words, searching }: { words: LevelWord[]; searching: boolean }) {
  const { locale } = useCourse();
  const hydrated = useHydrated();
  const known = useProgress((p) => p.known);
  const levels = new Map<string, Map<string, LevelWord[]>>();
  for (const w of words) {
    const topics = levels.get(w.level) ?? new Map<string, LevelWord[]>();
    const topic = w.topic || "Khác";
    topics.set(topic, [...(topics.get(topic) ?? []), w]);
    levels.set(w.level, topics);
  }

  return (
    <div className="vocab-topics">
      {locale === "en-US" && <Link className="vocab-ipa-link" href={coursePath("en", "/ipa")}>Luyện bảng phiên âm IPA <PaperIcon name="arrow-right" size={16} /></Link>}
      {[...levels].map(([level, topics], levelIndex) => (
        <section key={level} aria-label={`Cấp độ ${levelLabel(level)}`}>
          <h2 className="vocab-level-title">
            {hasLevelBadge(level) && <ExamBadge level={level} size={34} />}
            <span>{levelLabel(level)}</span>
            <small>{topics.size} chủ đề · {[...topics.values()].reduce((sum, list) => sum + list.length, 0)} từ</small>
          </h2>
          <div className="vocab-topic-list">
            {[...topics].map(([topic, list], topicIndex) => {
              const learned = hydrated ? list.filter((w) => known[w.word]).length : 0;
              return (
                <details className="card vocab-topic" key={`${level}-${topic}-${searching}`} open={searching || (levelIndex === 0 && topicIndex === 0)}>
                  <summary>
                    <span className="vocab-topic-name">{topic}</span>
                    <span className="vocab-topic-meta">{hydrated ? `${learned}/${list.length} đã thuộc` : `${list.length} từ`}</span>
                    <Progress max={list.length} value={learned} aria-hidden />
                    <DetailsIcon rotate={180} className="details-icon"><PaperIcon name="chevron-down" className="vocab-topic-chevron" /></DetailsIcon>
                  </summary>
                  <VocabTable words={list} locale={locale} bare />
                </details>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Chế độ tập trung: phủ kín màn hình, chỉ còn thẻ, tiến độ và ba nút. */
function Flashcards({ words, matches, level, setLevel, levels }: {
  words: LevelWord[];
  matches: (w: LevelWord) => boolean;
  level: string;
  setLevel: (level: string) => void;
  levels: string[];
}) {
  const { code, locale } = useCourse();
  const router = useRouter();
  const { update, studied } = useProgressActions();
  const [order, setOrder] = useState(() => shuffle(words));
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();
  const known = useProgress((p) => p.known);
  const pool = order.filter(matches);
  const deck = pool.filter((w) => !known[w.word]);
  const w = deck[0];
  const exit = () => router.push(coursePath(code, "/tu-vung"));

  function again() {
    if (!w) return;
    setOrder((o) => [...o.filter((x) => x !== w), w]);
    setFlipped(false);
  }
  function got() {
    if (!w) return;
    update((p) => ({ known: { ...p.known, [w.word]: true } }));
    studied();
    setFlipped(false);
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.target instanceof HTMLElement && event.target.closest("input, [role=combobox], [role=listbox]")) return;
      if (event.key === "Escape") exit();
      else if (event.key === " " && w) { event.preventDefault(); setFlipped((value) => !value); }
      else if (event.key === "ArrowLeft") again();
      else if (event.key === "ArrowRight") got();
    }
    window.addEventListener("keydown", onKey);
    document.body.dataset.focusMode = "true";
    return () => {
      window.removeEventListener("keydown", onKey);
      delete document.body.dataset.focusMode;
    };
  });

  return createPortal(
    <m.div className="flash-focus" role="dialog" aria-modal="true" aria-label="Học flashcard" initial={{ opacity: 0.55, y: 8, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.22, ease: "easeOut" }}>
      <div className="flash-focus-bar">
        <Link className="btn ghost icon-button" href={coursePath(code, "/tu-vung")} aria-label="Thoát chế độ tập trung"><PaperIcon name="close" /></Link>
        <Progress aria-label="Tiến độ bộ thẻ" max={Math.max(pool.length, 1)} value={pool.length - deck.length} />
        <span className="flash-focus-count">{pool.length - deck.length}/{pool.length}</span>
        <Select value={level || allLevels} onValueChange={(next) => setLevel(next === allLevels ? "" : next)}>
          <SelectTrigger aria-label="Cấp độ" className="flash-focus-level">
            <SelectValue>{level ? levelLabel(level) : "Tất cả"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={allLevels}>Tất cả cấp độ</SelectItem>
            {levels.map((l) => <SelectItem key={l} value={l}>{levelLabel(l)}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {!w ? (
        <div className="flash-focus-main flash-focus-done">
          <p>{pool.length ? <span className="paper-status"><StudyIcon name="completion" size={22} /> Bạn đã thuộc hết bộ thẻ này</span> : "Không có thẻ nào ở cấp độ này."}</p>
          <div className="row button-row center">
            {pool.length > 0 && (
              <button className="btn" type="button" onClick={() => update((p) => {
                const next = { ...p.known };
                pool.forEach((x) => delete next[x.word]);
                return { known: next };
              })}>Ôn lại từ đầu</button>
            )}
            <Link className="btn ghost" href={coursePath(code, "/tu-vung")}>Thoát</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="flash-focus-main">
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
                  <><b lang={locale}>{w.word}</b><span>{w.ipa}</span><span className="ipa">Bấm hoặc nhấn Space để lật</span></>
                )}
              </m.span>
            </m.button>
          </div>
          <div className="flash-focus-actions">
            <button className="btn ghost" type="button" onClick={again}><PaperIcon name="undo" /> Ôn lại</button>
            <SayButton text={w.word} voiceLocale={locale === "en-US" ? "en-GB" : undefined} />
            <button className="btn" type="button" onClick={got}><PaperIcon name="check" /> Đã thuộc</button>
          </div>
          <p className="flash-focus-hint" aria-hidden="true">Space lật thẻ · ← ôn lại · → đã thuộc · Esc thoát</p>
        </>
      )}
    </m.div>,
    document.body,
  );
}
