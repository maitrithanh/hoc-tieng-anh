import Link from "next/link";
import Brand from "./Brand";

export default function Footer() {
  return (
    <footer>
      <div className="wrap cols">
        <div>
          <Brand />
          <p>Học tiếng Anh từng bậc, từ A1 đến C2. Tiến độ lưu ngay trên máy bạn.</p>
          <Link href="/#gop-y">Góp ý</Link>
        </div>
        <div><h4>Học</h4><Link href="/lo-trinh">Lộ trình</Link><Link href="/tu-vung">Từ vựng</Link><Link href="/ngu-phap">Ngữ pháp</Link></div>
        <div><h4>Kiểm tra</h4><Link href="/bai-thi/xep-lop">Thi xếp lớp</Link><Link href="/bai-thi">Thi cuối cấp độ</Link><Link href="/tien-do">Tiến độ của tôi</Link></div>
        <div><h4>Cấp độ</h4><Link href="/cap-do/a1">A1 – A2 Cơ bản</Link><Link href="/cap-do/b1">B1 – B2 Trung cấp</Link><Link href="/cap-do/c1">C1 – C2 Nâng cao</Link></div>
      </div>
    </footer>
  );
}
