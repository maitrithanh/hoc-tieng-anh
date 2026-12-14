import type { Metadata } from "next";
import Link from "next/link";
import DoneMark from "@/components/DoneMark";
import { LEVELS, lessonKey } from "@/data";

export const metadata: Metadata = { title: "Lộ trình A1 → C2" };

export default function Roadmap() {
  return (
    <div className="wrap">
      <section>
        <h1>Lộ trình A1 → C2</h1>
        <p>Học lần lượt từ trên xuống. Chưa chắc trình độ? <Link href="/bai-thi/xep-lop">Làm bài xếp lớp</Link>.</p>
      </section>
      <div className="stack">
        {LEVELS.map((l) => (
          <div className="card" key={l.id}>
            <span className="tag">{l.id.toUpperCase()} · {l.band}</span>
            <h2>{l.name}</h2>
            <p>{l.goal}</p>
            <ul>
              {l.lessons.map((x, i) => (
                <li key={x.t}><Link href={`/bai/${l.id}/${i + 1}`}>{x.t}</Link> <DoneMark id={lessonKey(l.id, i)} /></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
