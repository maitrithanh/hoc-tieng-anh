"use client";

import { useEffect, type ReactNode } from "react";
import * as m from "motion/react-m";

// Template mount lại ở mỗi lần chuyển trang. Lần vào đầu tiên không chạy hiệu ứng để HTML dựng sẵn hiện ngay, không chờ JS.
let navigated = false;

export default function PageTransition({ children }: { children: ReactNode }) {
  const first = !navigated;
  useEffect(() => { navigated = true; }, []);
  return (
    <m.div initial={first ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: [0.2, 0.8, 0.3, 1] }}>
      {children}
    </m.div>
  );
}
