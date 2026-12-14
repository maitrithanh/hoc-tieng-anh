import type { Metadata } from "next";
import Link from "next/link";
import { LEVELS } from "@/data";

export const metadata: Metadata = { title: "Ngữ pháp" };

export default function Grammar() {
  return (
    <div className="wrap">
      <section><h1>Ngữ pháp</h1><p>Toàn bộ chủ điểm, xếp từ dễ đến khó.</p></section>
      <div className="grid">
        {LEVELS.flatMap((l) =>
          l.lessons.map((x, i) => (
            <Link className="card" href={`/bai/${l.id}/${i + 1}`} key={x.t}>
              <span className="tag">{l.id.toUpperCase()}</span><h3>{x.g.h}</h3><p>{x.g.f}</p>
            </Link>
          )),
        )}
      </div>
    </div>
  );
}
