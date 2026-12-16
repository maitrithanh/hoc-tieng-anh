import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DoneMark from "@/components/DoneMark";
import Mascot from "@/components/Mascot";
import { lessonKey } from "@/lib/course-content";
import { getLessonThumbnail } from "@/lib/lesson-art";
import "@/app/lessons.css";

export async function generateMetadata({ params }: PageProps<"/hoc/[language]/cap-do/[level]">): Promise<Metadata> {
  const { language, level } = await params;
  const code = requireLanguage(language).code;
  const l = (await getCourseOutline(code)).find((item) => item.id === level);
  return l ? { title: `${levelLabel(l.id)} – ${l.name}`, description: l.goal } : {};
}

export default async function LevelPage({ params }: PageProps<"/hoc/[language]/cap-do/[level]">) {
  const { language, level } = await params;
  const code = requireLanguage(language).code;
  const l = (await getCourseOutline(code)).find((item) => item.id === level);
  if (!l) notFound();
  return (
    <div className="wrap">
      <section className="page-heading">
        <div>
          <span className="tag">{levelLabel(l.id)}{levelLabel(l.id) !== l.band && ` · ${l.band}`}</span>
          <h1>{l.name}</h1>
          <p>{l.goal}</p>
        </div>
        <Mascot pose="reading" />
      </section>
      <div className="grid">
        {l.lessons.map((x, i) => {
          const thumbnail = getLessonThumbnail(code, l.id, x.id);
          return (
            <Link className="card" href={coursePath(code, `/bai/${l.id}/${x.id}`)} key={x.id}>
              {thumbnail ? (
                <div className="level-lesson-cover">
                  <Image src={thumbnail} width={320} height={180} alt="" loading="lazy" unoptimized />
                  <span className="num">{i + 1}</span>
                </div>
              ) : <span className="num">{i + 1}</span>}
              <h3>{x.t}</h3>
              <p>{x.topic}</p>
              {x.preview && <span className="tag">Học thử</span>}
              <p className="ipa"><DoneMark id={lessonKey(l.id, x.id)} todo="Chưa học" /></p>
            </Link>
          );
        })}
      </div>
      <div className="row"><Link className="btn" href={coursePath(code, `/bai-thi/${l.id}`)}>Thi cuối cấp độ {levelLabel(l.id)}</Link></div>
    </div>
  );
}
