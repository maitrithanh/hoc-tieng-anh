"use client";

import { useProgress } from "@/lib/store";

export default function BestScore({ level }: { level: string }) {
  const score = useProgress().tests[level];
  return <p className="ipa">{score == null ? "Chưa thi" : `Điểm cao nhất: ${score}%`}</p>;
}
