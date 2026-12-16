import type { MotionProps } from "motion/react";

/** Thuộc tính chuyển động dùng chung, để cả ứng dụng cùng một nhịp. Rải lên `m.*` bằng `{...reveal(i)}`. */

/** Hiện dần khi cuộn tới: chỉ dịch chuyển (transform), nội dung luôn nhìn thấy nên không chờ JS và không làm xô bố cục. */
export const reveal = (index = 0) => ({
  initial: { y: 16 },
  whileInView: { y: 0 },
  viewport: { once: true }, // không đặt lề âm: phần tử sát đáy trang sẽ không bao giờ vào vùng quan sát
  transition: { type: "spring", stiffness: 260, damping: 26, delay: Math.min(index, 6) * 0.05 },
}) as const;

/** Đổi nội dung theo bước (câu hỏi kế tiếp, bước kế tiếp): trượt vào từ bên phải. */
export const stepIn = {
  initial: { opacity: 0, x: 16 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.22, ease: [0.2, 0.8, 0.3, 1] },
} as const;

/** Vòng sáng lan ra rồi tan, lặp mãi: dùng cho chấm "đang học", nút "bài tiếp theo". Chỉ transform/opacity nên chạy trên GPU. */
export const ripple: MotionProps = {
  animate: { scale: [1, 1.9], opacity: [0.45, 0] },
  transition: { duration: 1.8, ease: "easeOut", repeat: Infinity },
};

/** Khối giữ chỗ nhấp nháy nhẹ. */
export const shimmer: MotionProps = {
  animate: { opacity: [1, 0.5, 1] },
  transition: { duration: 1.4, ease: "easeInOut", repeat: Infinity },
};

// ── Hiệu ứng một lần theo trạng thái (thay cho @keyframes) ─────────────────────

const ATLAS_EASE: [number, number, number, number] = [0.2, 0.65, 0.25, 1];

/** Trồi lên nhẹ khi vào trang (trang chọn ngôn ngữ). Nội dung vẫn đọc được trước khi hydrate vì chỉ mờ nhẹ. */
export const rise = (duration = 0.5, delay = 0): MotionProps => ({
  initial: { opacity: 0.52, y: 13 },
  animate: { opacity: 1, y: 0 },
  transition: { duration, delay, ease: ATLAS_EASE },
});

const unfolded = { opacity: 1, y: 0, rotateX: 0, scale: 1, transformPerspective: 820 };
const folded = { opacity: 0.42, y: 22, rotateX: 14, scale: 0.97, transformPerspective: 820 };

/** Mở ra như tờ giấy gấp. */
export const unfold = (delay = 0, duration = 0.52): MotionProps => ({
  initial: folded, animate: unfolded, transition: { duration, delay, ease: ATLAS_EASE },
});

/** Như `unfold` nhưng chạy khi cuộn tới, mỗi thẻ trễ thêm 72ms. */
export const unfoldOnView = (index: number): MotionProps => ({
  initial: folded, whileInView: unfolded, viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.52, delay: 0.045 + index * 0.072, ease: ATLAS_EASE },
});

/** Ngôi sao bật ra khi xuất hiện. */
export const pop = (delay = 0, duration = 0.7): MotionProps => ({
  initial: { opacity: 0, scale: 0.25, rotate: -48 },
  animate: { opacity: [0, 1, 1], scale: [0.25, 1.18, 1], rotate: [-48, 12, 0] },
  transition: { duration, delay, times: [0, 0.65, 1], ease: "easeOut" },
});

/** Mảnh giấy văng ra rồi tan khi hoàn thành bài. */
export const burst = (x: number, y: number, turn: number): MotionProps => ({
  initial: { opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0, rotateY: 45 },
  animate: { opacity: [0, 1, 1, 0], x, y, scale: [0.2, 1], rotate: turn, rotateY: 65 },
  transition: { duration: 0.8, ease: "easeOut", opacity: { times: [0, 0.22, 0.64, 1], duration: 0.8 } },
});

/** Ngọn lửa chuỗi ngày bùng lên. */
export const ignite: MotionProps = {
  initial: { scale: 0.9, rotate: -6 },
  animate: { scale: [0.9, 1.09, 1], rotate: [-6, 3, 0] },
  transition: { duration: 0.48, times: [0, 0.62, 1], ease: "easeOut" },
};

/** Huy hiệu vừa đạt: nảy lên. */
export const earn: MotionProps = {
  initial: { scale: 0.88 },
  animate: { scale: [0.88, 1.1, 1], rotate: [0, -4, 0] },
  transition: { duration: 0.5, times: [0, 0.65, 1], ease: "easeOut" },
};

/** Đáp án đúng: nhún nhẹ. */
export const affirm: MotionProps = {
  animate: { y: [0, -3, 0, 0], rotate: [0, -1.5, 0.7, 0] },
  transition: { duration: 0.4, times: [0, 0.45, 0.72, 1], ease: "easeOut" },
};

/** Chọn một sao đánh giá. */
export const starPick: MotionProps = {
  animate: { scale: [1, 1.15, 1], rotate: [0, -8, 0] },
  transition: { duration: 0.28, times: [0, 0.55, 1], ease: ATLAS_EASE },
};

/** Tờ giấy IPA nghiêng vào rồi đặt xuống. */
export const paperArrive: MotionProps = {
  initial: { rotateY: -16, rotate: -4, y: 5, transformPerspective: 540 },
  animate: { rotateY: [-16, 4, 0], rotate: [-4, 1, 0], y: [5, -4, 0], transformPerspective: 540 },
  transition: { duration: 0.72, times: [0, 0.65, 1], ease: "easeOut" },
};

/** Nhiệm vụ trên quỹ đạo bật ra lần lượt. */
export const dashPop = (index: number): MotionProps => ({
  initial: { opacity: 0, scale: 0.6 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, delay: index * 0.08, ease: [0.2, 0.9, 0.3, 1.3] },
});

export const dashRings: MotionProps = {
  initial: { opacity: 0.1, scale: 0.85 },
  animate: { opacity: 0.5, scale: 1 }, // 0.5 = độ đậm tĩnh của vòng (home.css)
  transition: { duration: 1.6, ease: "easeOut" },
};

/** Khối nổi lên khi mở hộp thoại (ảnh huy hiệu trong hộp xếp lớp). */
export const settle: MotionProps = {
  initial: { opacity: 0.55, y: 12, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.42, delay: 0.08, ease: [0.2, 0.7, 0.3, 1] },
};
