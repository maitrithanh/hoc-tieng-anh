"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/account";
import Lottie from "./Lottie";
import "@/app/site-effects.css";

// Mỗi chủ đề = một nhóm lớp Lottie. Chủ đề nào chạy do bảng site_effects trên máy chủ quyết định (/api/site-effects).
// top: dải trang trí bám mép trên; fall: lớp rơi phủ toàn màn hình.
const THEMES: Record<string, { top: string; fall: string }> = {
  christmas: { top: "/lottie/lights.json", fall: "/lottie/snow.json" },
  tet: { top: "/lottie/lanterns.json", fall: "/lottie/petals.json" },
};

/** Hiệu ứng theo mùa cho toàn site. Không chặn thao tác (pointer-events: none) và tắt khi người dùng chọn giảm chuyển động. */
export default function SiteEffects() {
  const [active, setActive] = useState<string[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    apiGet<string[]>("/api/site-effects", controller.signal).then(setActive).catch(() => {});
    return () => controller.abort();
  }, []);
  const themes = active.filter((key) => key in THEMES);
  if (!themes.length) return null;
  return (
    <div className="site-fx" aria-hidden="true">
      {themes.map((key) => (
        <div key={key} data-theme-fx={key}>
          <Lottie src={THEMES[key].fall} loop className="site-fx-fall" />
          <Lottie src={THEMES[key].top} loop fit="xMidYMin meet" className="site-fx-top" />
        </div>
      ))}
    </div>
  );
}
