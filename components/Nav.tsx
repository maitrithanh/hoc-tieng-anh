"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import ProfileMenu from "./ProfileMenu";

const LINKS = [
  ["/lo-trinh", "Lộ trình"],
  ["/tu-vung", "Từ vựng"],
  ["/ngu-phap", "Ngữ pháp"],
  ["/bai-thi", "Bài thi"],
  ["/tien-do", "Tiến độ"],
];

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("lentrinh-theme", theme);
  } catch {}
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Rời trang thì ngừng đọc.
  useEffect(() => () => window.speechSynthesis?.cancel(), [pathname]);

  return (
    <header className="nav">
      <div className="wrap">
        <Brand />
        <div className="nav-actions">
          <ProfileMenu />
          <button className="menu-btn" type="button" aria-label={open ? "Đóng menu" : "Mở menu"} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d={open ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        <nav id="main-navigation" aria-label="Chính" className={open ? "open" : ""}>
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={pathname.startsWith(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <button className="theme-btn" type="button" aria-label="Đổi giao diện sáng/tối" onClick={toggleTheme}>
            <svg className="theme-moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M20.8 14.1A8.5 8.5 0 0 1 9.9 3.2a9 9 0 1 0 10.9 10.9Z" />
            </svg>
            <svg className="theme-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
}
