import Image from "next/image";

export type StudyIconName =
  | "roadmap" | "grammar" | "vocab" | "listen" | "speak" | "read" | "write" | "test"
  | "progress" | "goal-trophy" | "completion";

export default function StudyIcon({ name, size, loading }: {
  name: StudyIconName;
  size: number;
  loading?: "eager" | "lazy";
}) {
  return <Image src={`/icons/${name}.webp`} alt="" width={size} height={size} loading={loading} unoptimized />;
}
