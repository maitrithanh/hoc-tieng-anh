"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { coursePath } from "@/lib/languages";
import Brand from "./Brand";
import { useCourse } from "./CourseContext";
import ProfileMenu from "./ProfileMenu";
import DesktopNavigation from "./course-navigation/DesktopNavigation";
import MobileNavigation, { getMobileBack, MobileBackLink } from "./course-navigation/MobileNavigation";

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
  const back = getMobileBack(path);

  // Rời trang thì ngừng đọc.
  useEffect(() => () => window.speechSynthesis?.cancel(), [pathname]);

  return (
    <>
      <header className="nav" data-mobile-practice={back ? true : undefined}>
        <div className="wrap">
          <Brand />
          {back && <MobileBackLink href={`${home}${back.path}`} label={back.label} />}
          <DesktopNavigation home={home} path={path} />
          <div className="nav-actions">
            <ProfileMenu />
            <button className="btn ghost icon-button theme-btn" type="button" aria-label="Đổi giao diện sáng/tối" onClick={toggleTheme}>
              <MoonIcon className="theme-moon" aria-hidden="true" />
              <SunIcon className="theme-sun" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      {!back && <MobileNavigation home={home} path={path} />}
    </>
  );
}
