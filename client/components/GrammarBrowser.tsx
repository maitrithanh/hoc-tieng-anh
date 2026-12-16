"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import ExamBadge, { hasLevelBadge } from "@/components/exam/ExamBadge";
import Mascot from "@/components/Mascot";
import PaperIcon from "@/components/PaperIcon";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useCourse } from "@/components/CourseContext";
import { lessonKey } from "@/lib/course-content";
import { coursePath, levelLabel } from "@/lib/languages";
import { useHydrated, useProgress } from "@/lib/store";
import type { CourseLevel } from "@/lib/types";
import "@/app/grammar.css";

// Bỏ dấu để gõ "thi hien tai" vẫn tìm ra "Thì hiện tại".
const fold = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/gi, "d").toLowerCase();

/** Danh sách chủ điểm ngữ pháp: tìm kiếm, lọc theo cấp, nhóm theo cấp có tiến độ, mỗi chủ điểm dẫn tới bài học. */
export default function GrammarBrowser({ levels }: { levels: CourseLevel[] }) {
  const { code } = useCourse();
  const ready = useHydrated();
  const done = useProgress((p) => p.done);
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const q = fold(query.trim());

  const groups = useMemo(() => levels
    .filter((item) => !level || item.id === level)
    .map((item) => ({
      ...item,
      shown: item.lessons.map((lesson, index) => ({ ...lesson, number: index + 1 }))
        .filter((lesson) => !q || fold(`${lesson.topic} ${lesson.t}`).includes(q)),
    }))
    .filter((item) => item.shown.length), [levels, level, q]);

  const total = levels.reduce((sum, item) => sum + item.lessons.length, 0);
  const found = groups.reduce((sum, item) => sum + item.shown.length, 0);
  const learned = (item: CourseLevel) => item.lessons.filter((lesson) => done[lessonKey(item.id, lesson.id)]).length;

  return (
    <div className="wrap grammar">
      <section className="page-heading grammar-hero">
        <div>
          <p className="grammar-kicker">{total} chủ điểm · {levels.length} cấp độ</p>
          <h1>Ngữ pháp</h1>
          <p>Mỗi chủ điểm nằm trong một bài học có ví dụ, bài tập và kiểm tra. Xếp từ dễ đến khó.</p>
        </div>
        <Mascot pose="reading" />
      </section>

      <div className="grammar-tools">
        <label className="grammar-search">
          <PaperIcon name="search" />
          <Input type="search" placeholder="Tìm chủ điểm, ví dụ: thì hiện tại, câu điều kiện…" aria-label="Tìm chủ điểm ngữ pháp" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <div className="grammar-levels" role="group" aria-label="Lọc theo cấp độ">
          <button type="button" aria-pressed={level === ""} onClick={() => setLevel("")}>Tất cả</button>
          {levels.map((item) => (
            <button type="button" key={item.id} aria-pressed={level === item.id} onClick={() => setLevel(item.id)}>{levelLabel(item.id)}</button>
          ))}
        </div>
      </div>
      <p className="grammar-count" aria-live="polite">{q || level ? `${found} chủ điểm phù hợp` : `${total} chủ điểm`}</p>

      {groups.length ? groups.map((item) => {
        const count = learned(item);
        return (
          <section className="grammar-level" key={item.id} aria-label={`Cấp độ ${levelLabel(item.id)}`}>
            <header className="grammar-level-head">
              {hasLevelBadge(item.id) && <ExamBadge level={item.id} size={52} />}
              <div>
                <h2>{levelLabel(item.id)} <span>· {item.name}</span></h2>
                <p>{item.goal}</p>
              </div>
              <div className="grammar-level-progress">
                <span>{ready ? `${count}/${item.lessons.length} đã học` : `${item.lessons.length} bài`}</span>
                <Progress max={item.lessons.length} value={ready ? count : 0} aria-label={`Tiến độ ${levelLabel(item.id)}`} />
              </div>
            </header>
            <ul className="grammar-list">
              {item.shown.map((lesson) => {
                const finished = ready && done[lessonKey(item.id, lesson.id)];
                const title = lesson.topic || lesson.t;
                return (
                  <li key={lesson.id}>
                    <Link className="grammar-item" data-done={finished || undefined} href={coursePath(code, `/bai/${item.id}/${lesson.id}`)}>
                      <span className="grammar-num" aria-hidden="true">{finished ? <PaperIcon name="check" size={16} /> : lesson.number}</span>
                      <span className="grammar-text">
                        <strong>{title}</strong>
                        {lesson.topic && lesson.topic !== lesson.t && <small>Bài {lesson.number}: {lesson.t}</small>}
                      </span>
                      <span className="grammar-go" aria-hidden="true"><PaperIcon name="arrow-right" size={16} /></span>
                      {finished && <span className="sr-only">Đã học</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      }) : <p className="grammar-empty">Không có chủ điểm nào khớp &ldquo;{query}&rdquo;. Thử từ khóa ngắn hơn hoặc chọn &ldquo;Tất cả&rdquo;.</p>}
    </div>
  );
}
