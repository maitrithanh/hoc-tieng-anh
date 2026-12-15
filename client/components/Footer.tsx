import Link from "next/link";
import { coursePath, type Language } from "@/lib/languages";
import Brand from "./Brand";

export default function Footer({ language }: { language: Language }) {
  const href = (path: string) => coursePath(language.code, path);
  return (
    <footer className="course-footer">
      <div className="wrap cols">
        <div>
          <Brand />
          <p>{language.name} · {language.range}</p>
          <Link href="/ngon-ngu#gop-y">Góp ý</Link>
        </div>
        <div>
          <h4>Học</h4>
          <Link href={href("/lo-trinh")}>Lộ trình</Link>
          <Link href={href("/tu-vung")}>Từ vựng</Link>
          <Link href={href("/ngu-phap")}>Ngữ pháp</Link>
        </div>
        <div>
          <h4>Kiểm tra</h4>
          {language.placement && <Link href={href("/bai-thi/xep-lop")}>Thi xếp lớp</Link>}
          <Link href={href("/bai-thi")}>Bài thi</Link>
          <Link href={href("/tien-do")}>Tiến độ của tôi</Link>
        </div>
        <div>
          <h4>Ngôn ngữ</h4>
          <Link href="/ngon-ngu">Chọn ngôn ngữ học</Link>
        </div>
      </div>
      <div className="wrap course-footer-mobile">
        <Link href="/ngon-ngu#gop-y">Góp ý</Link>
        <Link href="/ngon-ngu">Đổi ngôn ngữ</Link>
      </div>
    </footer>
  );
}
