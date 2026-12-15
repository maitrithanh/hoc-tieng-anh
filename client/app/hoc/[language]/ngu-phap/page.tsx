import type { Metadata } from "next";
import { getCourseOutline, requireLanguage } from "@/lib/course-page";
import { coursePath } from "@/lib/languages";
import Link from "next/link";
import Mascot from "@/components/Mascot";

export const metadata: Metadata = { title: "Ngữ pháp" };

export default async function Grammar({ params }: { params: Promise<{ language: string }> }) {
  const language = requireLanguage((await params).language);
  const levels = await getCourseOutline(language.code);

  return (
    <div className="wrap">
      <section className="page-heading">
        <div><h1>Ngữ pháp</h1><p>Toàn bộ chủ điểm, xếp từ dễ đến khó.</p></div>
        <Mascot pose="reading" />
      </section>
      <div className="grid">
        {levels.flatMap((l) =>
          l.lessons.map((x) => (
            <Link className="card" href={coursePath(language.code, `/bai/${l.id}/${x.id}`)} key={`${l.id}-${x.id}`}>
              <span className="tag">{l.band}</span><h3>{x.topic || x.t}</h3>
            </Link>
          )),
        )}
      </div>
    </div>
  );
}
