import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DoneMark from "@/components/DoneMark";
import { LEVELS, findLevel, lessonKey } from "@/data";

export const dynamicParams = false;
export const generateStaticParams = () => LEVELS.map((l) => ({ level: l.id }));

export async function generateMetadata({ params }: PageProps<"/cap-do/[level]">): Promise<Metadata> {
  const l = findLevel((await params).level);
  return l ? { title: `${l.id.toUpperCase()} – ${l.name}`, description: l.goal } : {};
}

export default async function LevelPage({ params }: PageProps<"/cap-do/[level]">) {
  const l = findLevel((await params).level);
  if (!l) notFound();
  return (
    <div className="wrap">
      <section>
        <span className="tag">{l.id.toUpperCase()} · {l.band}</span>
        <h1>{l.name}</h1>
        <p>{l.goal}</p>
      </section>
      <div className="grid">
        {l.lessons.map((x, i) => (
          <Link className="card" href={`/bai/${l.id}/${i + 1}`} key={x.t}>
            <span className="num">{i + 1}</span>
            <h3>{x.t}</h3>
            <p>{x.g.h}</p>
            <p className="ipa"><DoneMark id={lessonKey(l.id, i)} done="✅ Đã hoàn thành" todo="Chưa học" /></p>
          </Link>
        ))}
      </div>
      <div className="row"><Link className="btn" href={`/bai-thi/${l.id}`}>Thi cuối cấp độ {l.id.toUpperCase()}</Link></div>
    </div>
  );
}
