"use client";

import CourseResource from "@/components/course/CourseResource";
import { ContentSkeleton } from "@/components/CourseSkeleton";
import { Translate } from "@/components/lesson/Write";
import dynamic from "next/dynamic";
import SayButton from "@/components/SayButton";
import VocabTable from "@/components/VocabTable";
import { lessonKey, parseWord } from "@/lib/course-content";
import type { StepKey } from "@/lib/lesson-flow";
import type { LessonContent } from "@/lib/types";

// Mỗi tab chỉ tải mã của nó khi được mở.
const loading = () => <ContentSkeleton />;
const LessonTest = dynamic(() => import("@/components/lesson/LessonTest"), { loading });
const Listen = dynamic(() => import("@/components/lesson/Listen"), { loading });
const Speak = dynamic(() => import("@/components/lesson/Speak"), { loading });
const Write = dynamic(() => import("@/components/lesson/Write"), { loading });
const Quiz = dynamic(() => import("@/components/Quiz"), { loading });

export type LessonTab = Exclude<StepKey, "result">;

function Panel({ tab, content: lesson, id, locale, level, number }: { tab: LessonTab; content: LessonContent; id: string; locale: string; level: string; number: number }) {
  const { g } = lesson;
  switch (tab) {
    case "grammar":
      return (
        <div className="stack">
          <div className="card">
            <h2>Luyện nhanh</h2>
            {lesson.scenario && <p>{lesson.scenario}</p>}
            <p>Gõ từ hoặc cụm từ trong bài theo nghĩa gợi ý.</p>
            {lesson.v.slice(0, 2).map(parseWord).map(({ word, vi }) => (
              <Translate key={word} vi={vi} answers={[word]} audioHint />
            ))}
          </div>
          <details open={!lesson.scenario}>
            <summary>Mẫu câu và giải thích</summary>
            <h3>{g.h}</h3>
            {/* Chỉ hiển thị HTML của kho nội dung do quản trị viên nhập. */}
            <p dangerouslySetInnerHTML={{ __html: g.x }} />
            <div className="formula">{g.f}</div>
            <h3>Ví dụ</h3>
            <ul>
              {g.ex.map(([en, vi]) => (
                <li key={en}><b lang={locale}>{en}</b> <SayButton text={en} /><br /><span className="ipa">{vi}</span></li>
              ))}
            </ul>
            <div className="warn"><b>Lỗi hay gặp:</b> <span dangerouslySetInnerHTML={{ __html: g.m }} /></div>
          </details>
        </div>
      );
    case "vocab":
      return <VocabTable words={lesson.v.map(parseWord)} locale={locale} />;
    case "listen":
      return <Listen d={lesson.d} level={level} lesson={number} />;
    case "speak":
      return <Speak d={lesson.d} />;
    case "read":
      return (
        <div className="stack">
          <div className="card">
            <h3>Bài đọc</h3>
            <p lang={locale}>{lesson.r}</p>
            <div className="row"><SayButton text={lesson.r} label="Nghe bài" icon="volume" rate={0.9} /></div>
          </div>
          <Quiz spec={{ kind: "read", level, lesson: number }} celebrateAt={1} />
        </div>
      );
    case "write":
      return <Write w={lesson.w} p={lesson.p} id={id} />;
    case "test":
      return <LessonTest level={level} lesson={number} id={id} />;
  }
}


export default function LessonStudy({ tab, course, level, number, locale }: { tab: LessonTab; course: string; level: string; number: number; locale: string }) {
  const path = `/api/courses/${course}/lessons/${level}/${number}`;
  return (
    <CourseResource<LessonContent> key={path} path={path}>
      {(content) => <Panel key={tab} tab={tab} content={content} level={level} number={number} id={lessonKey(level, number)} locale={locale} />}
    </CourseResource>
  );
}
