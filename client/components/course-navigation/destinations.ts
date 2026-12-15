export const courseSections = [
  { path: "/lo-trinh", label: "Lộ trình" },
  { path: "/tu-vung", label: "Từ vựng" },
  { path: "/ngu-phap", label: "Ngữ pháp" },
  { path: "/bai-thi", label: "Bài thi" },
  { path: "/tien-do", label: "Tiến độ" },
] as const;

export type CourseSection = (typeof courseSections)[number]["path"];

export function isCurrentSection(path: string, section: CourseSection) {
  return path === section || path.startsWith(`${section}/`) ||
    (section === "/lo-trinh" && path.startsWith("/cap-do/"));
}
