"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

/** Hàng trượt vô tận (nội dung đã lặp để -50% liền mạch). Rê chuột hoặc focus vào thì dừng. */
export default function MarqueeRow({ children, seconds, reverse = false }: { children: ReactNode; seconds: number; reverse?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const controls = useRef<ReturnType<typeof animate>>(undefined);
  const still = useReducedMotion();

  useEffect(() => {
    if (still || !track.current) return;
    const x = reverse ? ["-50%", "0%"] : ["0%", "-50%"];
    controls.current = animate(track.current, { x }, { duration: seconds, ease: "linear", repeat: Infinity });
    return () => controls.current?.stop();
  }, [still, seconds, reverse]);

  return (
    <div
      className="review-row"
      onPointerEnter={() => controls.current?.pause()}
      onPointerLeave={() => controls.current?.play()}
      onFocus={() => controls.current?.pause()}
      onBlur={() => controls.current?.play()}
    >
      <div className="review-track" ref={track}>{children}</div>
    </div>
  );
}
