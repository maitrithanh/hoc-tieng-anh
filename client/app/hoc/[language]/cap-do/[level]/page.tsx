import { requireLanguage } from "@/lib/course-page";
import { coursePath, levelLabel } from "@/lib/languages";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DoneMark from "@/components/DoneMark";
import Mascot from "@/components/Mascot";
import { getLevels, findLevel, lessonKey } from "@/data";

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { language: string } }) => getLevels(requireLanguage(params.language).code).map((l) => ({ level: l.id }));

export async function generateMetadata({ params }: PageProps<"/hoc/[language]/cap-do/[level]">): Promise<Metadata> {
  const { language, level } = await params;
  const code = requireLanguage(language).code;
  const l = findLevel(level, code);
  return l ? { title: `${levelLabel(l.id)} – ${l.name}`, description: l.goal } : {};
}

export default async function LevelPage({ params }: PageProps<"/hoc/[language]/cap-do/[level]">) {
  const { language, level } = await params;
  const code = requireLanguage(language).code;
  const l = findLevel(level, code);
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
        {l.lessons.map((x, i) => (
          <Link className="card" href={coursePath(code, `/bai/${l.id}/${x.id}`)} key={x.id}>
            <span className="num">{i + 1}</span>
            <h3>{x.t}</h3>
            <p>{x.scenario ?? x.g.h}</p>
            <p className="ipa"><DoneMark id={lessonKey(l.id, x.id)} done="✅ Đã hoàn thành" todo="Chưa học" /></p>
          </Link>
        ))}
      </div>
      <div className="row"><Link className="btn" href={coursePath(code, `/bai-thi/${l.id}`)}>Thi cuối cấp độ {levelLabel(l.id)}</Link></div>
    </div>
  );
}
