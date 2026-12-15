import { requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import { getLessonArt } from "@/lib/lesson-art";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LessonTest from "@/components/lesson/LessonTest";
import LessonScene from "@/components/lesson/LessonScene";
import LessonTabs from "@/components/lesson/LessonTabs";
import Listen from "@/components/lesson/Listen";
import Speak from "@/components/lesson/Speak";
import Write, { Translate } from "@/components/lesson/Write";
import Mascot, { type MascotPose } from "@/components/Mascot";
import Quiz from "@/components/Quiz";
import SayButton from "@/components/SayButton";
import StudyIcon from "@/components/StudyIcon";
import VocabTable from "@/components/VocabTable";
import { getLevels, findLevel, lessonKey, parseWord } from "@/data";
import type { Lesson } from "@/lib/types";
import "@/app/lessons.css";

const TABS = [
  ["grammar", "Ngữ pháp"], ["vocab", "Từ vựng"], ["listen", "Nghe"], ["speak", "Nói"],
  ["read", "Đọc"], ["write", "Viết"], ["test", "Bài kiểm tra"],
] as const;
type Tab = (typeof TABS)[number][0];
type Props = PageProps<"/hoc/[language]/bai/[level]/[lesson]/[[...tab]]">;

const TAB_MASCOTS: Record<Tab, MascotPose> = {
  grammar: "reading",
  vocab: "reading",
  listen: "listening",
  speak: "listening",
  read: "reading",
  write: "reading",
  test: "exam",
};

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { language: string } }) =>
  getLevels(requireLanguage(params.language).code).flatMap((l) =>
    l.lessons.flatMap((lesson) =>
      // Tab đầu nằm ở URL gốc của bài.
      TABS.map(([tab], t) => ({ level: l.id, lesson: String(lesson.id), tab: t ? [tab] : [] })),
    ),
  );

async function load(params: Props["params"]) {
  const { language, level: id, lesson: number, tab: segments } = await params;
  const course = requireLanguage(language);
  if (segments && segments.length !== 1) notFound();
  const level = findLevel(id, course.code);
  const index = level?.lessons.findIndex((lesson) => String(lesson.id) === number) ?? -1;
  const lesson = level?.lessons[index];
  const t = TABS.findIndex(([k]) => k === (segments?.[0] ?? "grammar"));
  if (!level || !lesson || t < 0) notFound();
  return { course, level, lesson, index, t };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level, lesson, t } = await load(params);
  const label = t === 0 && lesson.scenario ? "Thực hành" : TABS[t][1];
  return { title: `${lesson.t} – ${label} (${levelLabel(level.id)})` };
}

function Panel({ tab, lesson, id, locale }: { tab: Tab; lesson: Lesson; id: string; locale: string }) {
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
            {/* HTML trong x, m là nội dung tĩnh do mình viết ở data/, không đến từ người dùng. */}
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
      return <Listen d={lesson.d} lq={lesson.lq} />;
    case "speak":
      return <Speak d={lesson.d} />;
    case "read":
      return (
        <div className="stack">
          <div className="card">
            <h3>Bài đọc</h3>
            <p lang={locale}>{lesson.r}</p>
            <div className="row"><SayButton text={lesson.r} label="🔊 Nghe bài" rate={0.9} /></div>
          </div>
          <Quiz questions={lesson.rq} celebrateAt={1} />
        </div>
      );
    case "write":
      return <Write w={lesson.w} p={lesson.p} id={id} />;
    case "test":
      return <LessonTest q={lesson.q} id={id} />;
  }
}

export default async function LessonPage({ params }: Props) {
  const { course, level, lesson, index, t } = await load(params);
  const base = coursePath(course.code, `/bai/${level.id}/${lesson.id}`);
  const nextLesson = level.lessons[index + 1];
  const href = (i: number) => (i ? `${base}/${TABS[i][0]}` : base);
  const art = getLessonArt(course.code, level.id, lesson.id);
  const pose = TAB_MASCOTS[TABS[t][0]];

  return (
    <div className="wrap">
      <header className="lesson-heading" data-illustrated={art ? true : undefined} data-compact={t > 0 ? true : undefined}>
        <div className="lesson-heading-copy">
          <p className="crumb"><Link href={coursePath(course.code, `/cap-do/${level.id}`)}>{levelLabel(level.id)}</Link> › Bài {index + 1}</p>
          <h1>{lesson.t}</h1>
        </div>
        {art ? <LessonScene key={art} src={art} pose={pose} /> : <Mascot pose={pose} />}
      </header>
      <LessonTabs>
        {TABS.map(([k, label], i) => (
          <Link key={k} href={href(i)} scroll={false} aria-current={i === t ? "page" : undefined}>
            <StudyIcon name={k} size={28} />
            {k === "grammar" && lesson.scenario ? "Thực hành" : label}
          </Link>
        ))}
      </LessonTabs>
      {/* key: đổi bài hoặc tab thì làm mới trạng thái câu trả lời */}
      <Panel key={`${base}/${t}`} tab={TABS[t][0]} lesson={lesson} id={lessonKey(level.id, lesson.id)} locale={course.locale} />
      <div className="row lesson-next">
        {t < TABS.length - 1 ? (
          <Link className="btn" href={href(t + 1)}>Tiếp: {TABS[t + 1][1]} →</Link>
        ) : nextLesson ? (
          <Link className="btn" href={coursePath(course.code, `/bai/${level.id}/${nextLesson.id}`)}>Bài tiếp theo →</Link>
        ) : (
          <Link className="btn" href={coursePath(course.code, `/bai-thi/${level.id}`)}>Thi cuối cấp độ →</Link>
        )}
      </div>
    </div>
  );
}
