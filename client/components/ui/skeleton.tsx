import type { CSSProperties } from "react";

/** Khối giữ chỗ có hiệu ứng quét sáng; chỉ để trang trí nên ẩn với trình đọc màn hình. */
export function Skeleton({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return <span className={`skeleton ${className}`} style={style} aria-hidden="true" />;
}
