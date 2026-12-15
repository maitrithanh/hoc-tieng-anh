import { BookOpenIcon, ChartNoAxesColumnIncreasingIcon, ChevronLeftIcon, ClipboardCheckIcon, LanguagesIcon, LibraryBigIcon } from "lucide-react";
import Link from "next/link";
import { levelLabel } from "@/lib/languages";
import { courseSections, isCurrentSection, type CourseSection } from "./destinations";

const icons = {
  "/lo-trinh": BookOpenIcon,
  "/tu-vung": LibraryBigIcon,
  "/ngu-phap": LanguagesIcon,
  "/bai-thi": ClipboardCheckIcon,
  "/tien-do": ChartNoAxesColumnIncreasingIcon,
} satisfies Record<CourseSection, typeof BookOpenIcon>;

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
      <ChevronLeftIcon size={19} aria-hidden="true" />
      {label}
    </Link>
  );
}

export default function MobileNavigation({ home, path }: { home: string; path: string }) {
  return (
    <nav className="mobile-tabbar" aria-label="Chính">
      {courseSections.map(({ path: section, label }) => {
        const Icon = icons[section];
        const study = section === "/lo-trinh";
        const active = isCurrentSection(path, section) || (study && path === "");

        return (
          <Link key={section} href={study ? home : `${home}${section}`} aria-current={active ? "page" : undefined}>
            <Icon size={20} aria-hidden="true" />
            <span>{study ? "Học" : label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
