import { paperArrive } from "@/lib/motion";
import { MotionImage } from "@/components/motion";

/** Phần đầu trang IPA: không phụ thuộc dữ liệu nên dựng sẵn từ server, hiện ngay không chờ API. */
export default function IpaHero() {
  return (
    <header className="page-heading ipa-hero">
      <div>
        <h1>Luyện IPA tiếng Anh</h1>
        <p>Học từng bước: làm quen bảng âm, luyện nghe, rồi kiểm tra. Giọng đọc mẫu là Anh-Anh.</p>
      </div>
      <div className="ipa-hero-art" aria-hidden="true">
        <MotionImage src="/ipa/paper-phonetics.webp" alt="" width={780} height={520} loading="eager" fetchPriority="high" unoptimized {...paperArrive} />
      </div>
    </header>
  );
}
