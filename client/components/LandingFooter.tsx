import Link from "next/link";
import { listLanguages } from "@/lib/course-page";
import { coursePath } from "@/lib/languages";
import Brand from "./Brand";

/** Chân trang của trang chọn ngôn ngữ: thương hiệu, danh sách khóa học và lối tắt trong trang. */
export default async function LandingFooter() {
  const languages = await listLanguages();
  return (
    <footer className="landing-footer">
      <div className="atlas-wrap landing-footer-grid">
        <div className="landing-footer-brand">
          <Brand href="/ngon-ngu" />
          <p>Học ngoại ngữ từng bước, theo nhịp của bạn. Mỗi ngày một bài là đủ.</p>
        </div>
        <nav aria-label="Khóa học">
          <h2>Khóa học</h2>
          {languages.filter((l) => !l.disabled).map(({ language }) => (
            <Link key={language.code} href={coursePath(language.code)}>{language.name}</Link>
          ))}
        </nav>
        <nav aria-label="Trong trang">
          <h2>Khám phá</h2>
          <a href="#chon-ngon-ngu">Chọn ngôn ngữ</a>
          <a href="#review-title">Người học nói gì</a>
          <a href="#faq-title">Câu hỏi thường gặp</a>
        </nav>
      </div>
      <div className="atlas-wrap landing-footer-bottom">
        <span>© 2026 LênTrình</span>
        <nav aria-label="Thông tin chung" className="landing-footer-legal">
          <Link href="/chinh-sach">Chính sách</Link>
          <Link href="/bao-mat">Bảo mật</Link>
          <Link href="/huong-dan">Hướng dẫn sử dụng</Link>
        </nav>
      </div>
    </footer>
  );
}
