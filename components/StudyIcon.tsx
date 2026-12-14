import Image from "next/image";

type Icon = "roadmap" | "grammar" | "vocab" | "listen" | "speak" | "read" | "write" | "test" | "progress";

export default function StudyIcon({ name, size }: { name: Icon; size: number }) {
  return <Image src={`/icons/${name}.webp`} alt="" width={size} height={size} unoptimized />;
}
