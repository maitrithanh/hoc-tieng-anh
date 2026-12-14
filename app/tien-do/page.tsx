import type { Metadata } from "next";
import Image from "next/image";
import ProgressView from "@/components/ProgressView";
import { levelSummaries } from "@/lib/summaries";

export const metadata: Metadata = { title: "Tiến độ của bạn" };

export default function ProgressPage() {
  return (
    <div className="wrap">
      <section className="progress-heading">
        <h1>Tiến độ của bạn</h1>
        <Image src="/art/milestones.webp" width={576} height={384} alt="" unoptimized />
      </section>
      <ProgressView levels={levelSummaries()} />
    </div>
  );
}
