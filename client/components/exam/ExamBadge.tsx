import Image from "next/image";
import { levelLabel } from "@/lib/languages";
import StudyIcon from "@/components/StudyIcon";

const badgeLevels = new Set(["a1", "a2", "b1", "b2", "c1", "c2"]);

export const hasLevelBadge = (level: string) => badgeLevels.has(level);

export default function ExamBadge({ level, size = 96 }: { level: string; size?: number }) {
  return badgeLevels.has(level) ? (
    <Image className="exam-badge" src={`/badges/levels/${level}.webp`} alt={levelLabel(level)} width={size} height={size} unoptimized />
  ) : <StudyIcon name="test" size={size} />;
}
