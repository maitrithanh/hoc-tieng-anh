"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { coursePath } from "@/lib/languages";
import Brand from "./Brand";
import { useCourse } from "./CourseContext";
import ProfileMenu from "./ProfileMenu";
import StreakBadge from "./StreakBadge";
import DesktopNavigation from "./course-navigation/DesktopNavigation";
import MobileNavigation, { getMobileBack, MobileBackLink } from "./course-navigation/MobileNavigation";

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
          <Brand href={home} />
          {back && <MobileBackLink href={`${home}${back.path}`} label={back.label} />}
          <DesktopNavigation home={home} path={path} />
          <div className="nav-actions">
            <StreakBadge />
            <ProfileMenu />
          </div>
        </div>
      </header>
      {!back && <MobileNavigation home={home} path={path} />}
    </>
  );
}
