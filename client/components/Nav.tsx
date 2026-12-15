"use client";

import { BookOpenIcon, ChartNoAxesColumnIncreasingIcon, ChevronLeftIcon, ClipboardCheckIcon, LanguagesIcon, LibraryBigIcon, MoonIcon, SunIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { coursePath, levelLabel } from "@/lib/languages";
import Brand from "./Brand";
import { useCourse } from "./CourseContext";
import ProfileMenu from "./ProfileMenu";

const LINKS = [
  ["/lo-trinh", "Lộ trình", BookOpenIcon],
  ["/tu-vung", "Từ vựng", LibraryBigIcon],
  ["/ngu-phap", "Ngữ pháp", LanguagesIcon],
  ["/bai-thi", "Bài thi", ClipboardCheckIcon],
  ["/tien-do", "Tiến độ", ChartNoAxesColumnIncreasingIcon],
] as const;

function practiceDestination(path: string) {
  const [section, id] = path.split("/").filter(Boolean);

  if (section === "bai" && id) return { path: `/cap-do/${id}`, label: levelLabel(id) };
  if (section === "bai-thi" && id) return { path: "/bai-thi", label: "Bài thi" };
  if (section === "tu-vung" && id === "the") return { path: "/tu-vung", label: "Từ vựng" };
  if (section === "ipa") return { path: "/lo-trinh", label: "Lộ trình" };
}

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("lentrinh-theme", theme);
  } catch {}
}

export default function Nav() {
  const { code } = useCourse();
  const pathname = usePathname();
  const home = coursePath(code);
  const path = pathname.slice(home.length);
  const back = practiceDestination(path);

  // Rời trang thì ngừng đọc.
  useEffect(() => () => window.speechSynthesis?.cancel(), [pathname]);

  function links(mobile: boolean) {
    return LINKS.map(([section, label, Icon]) => {
      const study = section === "/lo-trinh";
      const studyHome = mobile && study;
      const active = path === section || path.startsWith(`${section}/`) ||
        (study && (path.startsWith("/cap-do/") || (studyHome && path === "")));

      return (
        <Link key={section} href={studyHome ? home : `${home}${section}`} aria-current={active ? "page" : undefined}>
          {mobile && <Icon size={20} aria-hidden="true" />}
          <span>{studyHome ? "Học" : label}</span>
        </Link>
      );
    });
  }

  return (
    <>
      <header className="nav" data-mobile-practice={back ? true : undefined}>
        <div className="wrap">
          <Brand />
          {back && (
            <Link className="btn ghost mobile-back" href={coursePath(code, back.path)} aria-label={`Quay lại ${back.label}`}>
              <ChevronLeftIcon size={19} aria-hidden="true" />
              {back.label}
            </Link>
          )}
          <nav aria-label="Chính">{links(false)}</nav>
          <div className="nav-actions">
            <ProfileMenu />
            <button className="btn ghost icon-button theme-btn" type="button" aria-label="Đổi giao diện sáng/tối" onClick={toggleTheme}>
              <MoonIcon className="theme-moon" aria-hidden="true" />
              <SunIcon className="theme-sun" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      {!back && <nav className="mobile-tabbar" aria-label="Chính">{links(true)}</nav>}
    </>
  );
}
