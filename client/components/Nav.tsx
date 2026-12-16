"use client";

import { usePathname } from "next/navigation";
import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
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

  const header = useRef<HTMLElement>(null);
  const still = useReducedMotion();

  // Cuộn xuống thì ẩn header cho rộng chỗ đọc, kéo ngược lên (hoặc về đầu trang) thì hiện lại. --nav-shown (1 → 0) chạy cùng nhịp
  // để các phần dính bên dưới header (thanh tab bài học, thanh công cụ bài thi) trượt theo, không để lại khoảng trống.
  useEffect(() => {
    const root = document.documentElement;
    const bar = header.current;
    if (!bar) return;
    const motion = { duration: still ? 0 : 0.28, ease: [0.2, 0.8, 0.3, 1] } as const;
    let last = window.scrollY, shown = true, frame = 0;
    function show(next: boolean) {
      if (next === shown) return;
      shown = next;
      animate(bar!, { y: next ? "0%" : "-120%" }, motion);
      animate(root, { "--nav-shown": next ? 1 : 0 }, motion);
    }
    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.max(window.scrollY, 0), delta = y - last;
        if (Math.abs(delta) < 6) return; // bỏ qua rung nhẹ
        last = y;
        show(y < 80 || delta < 0);
      });
    }
    const reveal = () => show(true); // dùng bàn phím vào header thì phải thấy nó
    window.addEventListener("scroll", onScroll, { passive: true });
    bar.addEventListener("focusin", reveal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      bar.removeEventListener("focusin", reveal);
      root.style.removeProperty("--nav-shown");
    };
  }, [still]);

  // Rời trang thì ngừng đọc.
  useEffect(() => () => window.speechSynthesis?.cancel(), [pathname]);

  return (
    <>
      <header ref={header} className="nav" data-mobile-practice={back ? true : undefined}>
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
