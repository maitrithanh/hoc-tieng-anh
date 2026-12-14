"use client";

import Link from "next/link";
import { lessonKey } from "@/data";
import { useProgress } from "@/lib/store";

type Summary = { id: string; band: string; name: string; goal: string; count: number };

export default function LevelCards({ levels }: { levels: Summary[] }) {
  const { done } = useProgress();
  return (
    <div className="grid">
      {levels.map((l) => {
        const finished = Array.from({ length: l.count }, (_, i) => done[lessonKey(l.id, i)]).filter(Boolean).length;
        return (
          <Link className="card" href={`/cap-do/${l.id}`} key={l.id}>
            <span className="tag">{l.id.toUpperCase()} · {l.band}</span>
            <h3>{l.name}</h3>
            <p>{l.goal}</p>
            <progress max={l.count} value={finished} aria-label={`Tiến độ ${l.id}`} />
            <p className="ipa">{finished}/{l.count} bài</p>
          </Link>
        );
      })}
    </div>
  );
}
