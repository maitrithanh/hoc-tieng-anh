import type { Metadata } from "next";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import Link from "next/link";
import DoneMark from "@/components/DoneMark";
import Mascot from "@/components/Mascot";
import { lessonKey } from "@/lib/course-content";

export const metadata: Metadata = { title: "Lộ trình" };

export default async function Roadmap({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const levels = await getCourseOutline(language.code);

  return (
    <div className="wrap">
      <section className="page-heading">
        <div>
          <h1>Lộ trình {language.range}</h1>
          <p>Học lần lượt từ trên xuống. {language.placement && <Link href={coursePath(language.code, "/bai-thi/xep-lop")}>Làm bài xếp lớp</Link>}</p>
          {language.code === "en" && <Link className="btn ghost" href={coursePath(language.code, "/ipa")}>Luyện IPA →</Link>}
        </div>
        <Mascot pose="reading" />
      </section>
      <div className="stack">
        {levels.map((l) => (
          <div className="card" key={l.id}>
            <span className="tag">{levelLabel(l.id)}{levelLabel(l.id) !== l.band && ` · ${l.band}`}</span>
            <h2>{l.name}</h2>
            <p>{l.goal}</p>
            <ul>
              {l.lessons.map((x) => (
                <li key={x.id}><Link href={coursePath(language.code, `/bai/${l.id}/${x.id}`)}>{x.t}</Link> {x.preview && <span className="tag">Học thử</span>} {x.practice && <span className="tag">Thực hành</span>} <DoneMark id={lessonKey(l.id, x.id)} /></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
