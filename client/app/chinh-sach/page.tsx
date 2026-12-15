import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Chính sách · LênTrình" };

export default function Policy() {
  return (
    <InfoPage title="Chính sách" lead="Những điều cơ bản về cách bạn dùng LênTrình và cách chúng tôi xử lý dữ liệu học.">
      <section>
        <h2>Cần tài khoản khi nào</h2>
        <p>Bài học đầu tiên của mỗi khóa được học thử mà không cần đăng nhập. Từ bài thứ hai, cùng với từ vựng và luyện IPA, bạn cần tài khoản. Tài khoản cũng lưu tên, ảnh đại diện và ngôn ngữ bạn đang học.</p>
      </section>
      <section>
        <h2>Dữ liệu được lưu ở đâu</h2>
        <ul>
          <li>Khi đăng nhập, tiến độ bài học, điểm bài thi, từ đã thuộc, bài viết đã lưu, chuỗi ngày học và mục tiêu tuần được lưu trên máy chủ, gắn với tài khoản của bạn, riêng cho từng ngôn ngữ.</li>
          <li>Tài khoản còn lưu tên hiển thị, email, mật khẩu (đã mã hoá một chiều), ảnh đại diện và ngôn ngữ bạn chọn học.</li>
          <li>Trình duyệt vẫn giữ một bản sao để dùng nhanh. Khi chưa đăng nhập, tiến độ chỉ nằm trong trình duyệt và không đi theo khi đổi máy.</li>
        </ul>
      </section>
      <section>
        <h2>Quyền của bạn</h2>
        <ul>
          <li>Bạn có thể xoá tiến độ của từng khóa ngay trong ứng dụng, ở trang Tiến độ. Việc xoá cũng được cập nhật lên tài khoản.</li>
          <li>Bạn có thể đăng xuất bất cứ lúc nào từ menu Tài khoản.</li>
          <li>Hiện chưa có nút tự xoá tài khoản trong ứng dụng.</li>
        </ul>
      </section>
      <section>
        <h2>Nội dung học</h2>
        <p>Bài học, từ vựng và đề thi nhằm mục đích luyện tập. Điểm bài thi xếp lớp chỉ mang tính tham khảo, không thay thế chứng chỉ chính thức.</p>
      </section>
    </InfoPage>
  );
}
