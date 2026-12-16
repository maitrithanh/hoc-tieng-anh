import Link from "next/link";
import PaperIcon from "@/components/PaperIcon";
import StudyIcon, { type StudyIconName } from "@/components/StudyIcon";
import { levelLabel } from "@/lib/languages";
import { courseSections, isCurrentSection, type CourseSection } from "./destinations";

const icons = {
  "/lo-trinh": "read",
  "/tu-vung": "vocab",
  "/ngu-phap": "grammar",
  "/bai-thi": "test",
  "/tien-do": "progress",
} satisfies Record<CourseSection, StudyIconName>;

export function getMobileBack(path: string) {
  const [section, id] = path.split("/").filter(Boolean);

  if (section === "bai" && id) return { path: `/cap-do/${id}`, label: levelLabel(id) };
  if (section === "bai-thi" && id) return { path: "/bai-thi", label: "Bài thi" };
  if (section === "tu-vung" && id === "the") return { path: "/tu-vung", label: "Từ vựng" };
  if (section === "ipa") return { path: "/lo-trinh", label: "Lộ trình" };
}

export function MobileBackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link className="btn ghost mobile-back" href={href} aria-label={`Quay lại ${label}`}>
      <PaperIcon name="chevron-left" size={19} />
      {label}
    </Link>
  );
}

export default function MobileNavigation({ home, path }: { home: string; path: string }) {
  return (
    <nav className="mobile-tabbar" aria-label="Chính">
      {courseSections.map(({ path: section, label }) => {
        const study = section === "/lo-trinh";
        const active = isCurrentSection(path, section) || (study && path === "");

        return (
          <Link key={section} href={study ? home : `${home}${section}`} aria-current={active ? "page" : undefined}>
            <StudyIcon name={icons[section]} size={25} loading="eager" />
            <span>{study ? "Học" : label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
