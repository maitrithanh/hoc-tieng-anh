"use client";

import Image from "next/image";
import { achievementSummary } from "@/lib/achievements";
import { resetProgress, useProgress } from "@/lib/store";
import { streak } from "@/lib/text";
import LevelCards from "./LevelCards";

export default function ProgressView({ levels }: { levels: Parameters<typeof LevelCards>[0]["levels"] }) {
  const p = useProgress();
  const { completed, passed, badges } = achievementSummary(p);
  const stats: [number, string][] = [
    [streak(p.days), "ngày liên tiếp"],
    [completed, "bài hoàn thành"],
    [Object.keys(p.known).length, "từ đã thuộc"],
    [passed, "cấp độ đã thi đạt"],
  ];
  return (
    <>
      <div className="grid stats">
        {stats.map(([n, label]) => <div className="card" key={label}><b>{n}</b>{label}</div>)}
      </div>
      <section className="achievements" aria-labelledby="achievements-title">
        <div className="achievements-heading">
          <h2 id="achievements-title">Huy hiệu thành tích</h2>
          <p className="ipa">Đã đạt {badges.filter((badge) => badge.earned).length}/{badges.length}</p>
        </div>
        <ul className="grid badge-grid" role="list">
          {badges.map(({ id, name, goal, earned }) => (
            <li className="card badge" data-earned={earned} key={id}>
              <Image src={`/badges/${id}.webp`} alt="" width={100} height={100} unoptimized />
              <h3>{name}</h3>
              <p>{goal}</p>
              <span className="tag">{earned ? "Đã đạt" : "Chưa đạt"}</span>
            </li>
          ))}
        </ul>
      </section>
      <section><h2>Tiến độ từng cấp độ</h2><LevelCards levels={levels} /></section>
      <button
        className="btn ghost"
        onClick={() => {
          if (confirm("Xoá toàn bộ tiến độ và bài viết đã lưu?")) resetProgress();
        }}
      >
        Xoá toàn bộ tiến độ
      </button>
    </>
  );
}
