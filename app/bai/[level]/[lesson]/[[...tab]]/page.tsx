import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LessonTest from "@/components/lesson/LessonTest";
import Listen from "@/components/lesson/Listen";
import Speak from "@/components/lesson/Speak";
import Write from "@/components/lesson/Write";
import Quiz from "@/components/Quiz";
import SayButton from "@/components/SayButton";
import StudyIcon from "@/components/StudyIcon";
import VocabTable from "@/components/VocabTable";
import { LEVELS, findLevel, lessonKey, parseWord } from "@/data";
import type { Lesson } from "@/lib/types";

const TABS = [
  ["grammar", "Ngữ pháp"], ["vocab", "Từ vựng"], ["listen", "Nghe"], ["speak", "Nói"],
  ["read", "Đọc"], ["write", "Viết"], ["test", "Bài kiểm tra"],
] as const;
type Tab = (typeof TABS)[number][0];
type Props = PageProps<"/bai/[level]/[lesson]/[[...tab]]">;

export const dynamicParams = false;
export const generateStaticParams = () =>
  LEVELS.flatMap((l) =>
    l.lessons.flatMap((_, i) =>
      // Tab đầu nằm ở URL gốc của bài.
      TABS.map(([tab], t) => ({ level: l.id, lesson: String(i + 1), tab: t ? [tab] : [] })),
    ),
  );

async function load(params: Props["params"]) {
  const { level: id, lesson: number, tab: segments } = await params;
  const level = findLevel(id);
  const index = Number(number) - 1;
  const lesson = level?.lessons[index];
  const t = TABS.findIndex(([k]) => k === (segments?.[0] ?? "grammar"));
  if (!level || !lesson || t < 0) notFound();
  return { level, lesson, index, t };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { level, lesson, t } = await load(params);
  return { title: `${lesson.t} – ${TABS[t][1]} (${level.id.toUpperCase()})` };
}

function Panel({ tab, lesson, id }: { tab: Tab; lesson: Lesson; id: string }) {
  const { g } = lesson;
  switch (tab) {
    case "grammar":
      return (
        <div className="card">
          <h2>{g.h}</h2>
          {/* HTML trong x, m là nội dung tĩnh do mình viết ở data/, không đến từ người dùng. */}
          <p dangerouslySetInnerHTML={{ __html: g.x }} />
          <div className="formula">{g.f}</div>
          <h3>Ví dụ</h3>
          <ul>
            {g.ex.map(([en, vi]) => (
              <li key={en}><b>{en}</b> <SayButton text={en} /><br /><span className="ipa">{vi}</span></li>
            ))}
          </ul>
          <div className="warn"><b>Lỗi hay gặp:</b> <span dangerouslySetInnerHTML={{ __html: g.m }} /></div>
        </div>
      );
    case "vocab":
      return <VocabTable words={lesson.v.map(parseWord)} />;
    case "listen":
      return <Listen d={lesson.d} lq={lesson.lq} />;
    case "speak":
      return <Speak d={lesson.d} />;
    case "read":
      return (
        <div className="stack">
          <div className="card">
            <h3>Bài đọc</h3>
            <p>{lesson.r}</p>
            <div className="row"><SayButton text={lesson.r} label="🔊 Nghe bài" rate={0.9} /></div>
          </div>
          <Quiz questions={lesson.rq} />
        </div>
      );
    case "write":
      return <Write w={lesson.w} p={lesson.p} id={id} />;
    case "test":
      return <LessonTest q={lesson.q} id={id} />;
  }
}

export default async function LessonPage({ params }: Props) {
  const { level, lesson, index, t } = await load(params);
  const base = `/bai/${level.id}/${index + 1}`;
  const href = (i: number) => (i ? `${base}/${TABS[i][0]}` : base);

  return (
    <div className="wrap">
      <header className="lesson-heading">
        <div>
          <p className="crumb"><Link href={`/cap-do/${level.id}`}>{level.id.toUpperCase()}</Link> › Bài {index + 1}</p>
          <h1>{lesson.t}</h1>
        </div>
        <StudyIcon name={TABS[t][0]} size={96} />
      </header>
      <nav className="tabs" aria-label="Phần của bài học">
        {TABS.map(([k, label], i) => (
          <Link key={k} href={href(i)} scroll={false} aria-current={i === t ? "page" : undefined}>
            <StudyIcon name={k} size={28} />
            {label}
          </Link>
        ))}
      </nav>
      {/* key: đổi bài hoặc tab thì làm mới trạng thái câu trả lời */}
      <Panel key={`${base}/${t}`} tab={TABS[t][0]} lesson={lesson} id={lessonKey(level.id, index)} />
      <div className="row">
        {t < TABS.length - 1 ? (
          <Link className="btn" href={href(t + 1)}>Tiếp: {TABS[t + 1][1]} →</Link>
        ) : index + 1 < level.lessons.length ? (
          <Link className="btn" href={`/bai/${level.id}/${index + 2}`}>Bài tiếp theo →</Link>
        ) : (
          <Link className="btn" href={`/bai-thi/${level.id}`}>Thi cuối cấp độ →</Link>
        )}
      </div>
    </div>
  );
}
