import type { Metadata } from "next";
import Link from "next/link";
import BestScore from "@/components/BestScore";
import { LEVELS } from "@/data";

export const metadata: Metadata = { title: "Bài thi" };

export default function Exams() {
  return (
    <div className="wrap">
      <section><h1>Bài thi</h1></section>
      <div className="grid">
        <Link className="card" href="/bai-thi/xep-lop"><span className="tag">A1–C2</span><h3>Thi xếp lớp</h3><p>24 câu · 12 phút</p></Link>
        {LEVELS.map((l) => (
          <Link className="card" href={`/bai-thi/${l.id}`} key={l.id}>
            <span className="tag">{l.id.toUpperCase()}</span><h3>Thi cuối cấp độ</h3><p>20 câu · 15 phút</p>
            <BestScore level={l.id} />
          </Link>
        ))}
      </div>
    </div>
  );
}
