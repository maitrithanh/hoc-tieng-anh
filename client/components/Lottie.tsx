"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

/** Phát một file Lottie (SVG, bản lottie-web nhẹ, nạp riêng khi cần). Tắt hẳn nếu người dùng chọn giảm chuyển động. */
export default function Lottie({ src, loop = false, className, fit = "xMidYMid slice" }: { src: string; loop?: boolean; className?: string; fit?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    if (still || !box.current) return;
    let dead = false;
    let stop = () => {};
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (dead || !box.current) return;
      const animation = lottie.loadAnimation({ container: box.current, renderer: "svg", loop, autoplay: true, path: src, rendererSettings: { preserveAspectRatio: fit } });
      stop = () => animation.destroy();
    });
    return () => { dead = true; stop(); };
  }, [src, loop, still, fit]);
  return <div ref={box} className={className} aria-hidden="true" />;
}
