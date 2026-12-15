import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Bảo mật · LênTrình" };

export default function Security() {
  return (
    <InfoPage title="Bảo mật" lead="Dữ liệu nào được thu thập, lưu ở đâu và được bảo vệ ra sao.">
      <section>
        <h2>Dữ liệu chúng tôi lưu</h2>
        <ul>
          <li>Khi đăng nhập, tiến độ học, điểm bài thi, từ đã thuộc, bài viết đã lưu và chuỗi ngày học được lưu trên máy chủ theo tài khoản.</li>
          <li>Ngoài ra máy chủ lưu: tên hiển thị, email, mật khẩu, ảnh đại diện (nếu bạn tải lên) và ngôn ngữ đang học.</li>
        </ul>
      </section>
      <section>
        <h2>Mật khẩu</h2>
        <p>Mật khẩu được băm một chiều trước khi lưu, nên không ai đọc lại được mật khẩu gốc, kể cả người vận hành hệ thống.</p>
      </section>
      <section>
        <h2>Phiên đăng nhập</h2>
        <p>Đăng nhập dùng cookie phiên của trình duyệt. Đăng xuất sẽ kết thúc phiên đó.</p>
      </section>
      <section>
        <h2>Theo dõi và quảng cáo</h2>
        <p>Ứng dụng không có mã phân tích, theo dõi hành vi hay quảng cáo của bên thứ ba.</p>
      </section>
      <section>
        <h2>Giọng nói</h2>
        <p>Phần luyện nói dùng tính năng nhận giọng nói của trình duyệt. Tuỳ trình duyệt, âm thanh có thể được xử lý bởi dịch vụ của nhà phát hành trình duyệt. Bạn có thể từ chối quyền micro bất cứ lúc nào.</p>
      </section>
      <section>
        <h2>Báo lỗi bảo mật</h2>
        <p>Nếu bạn phát hiện lỗ hổng, hãy báo cho người vận hành ứng dụng mà bạn nhận được liên kết, thay vì công khai.</p>
      </section>
    </InfoPage>
  );
}
