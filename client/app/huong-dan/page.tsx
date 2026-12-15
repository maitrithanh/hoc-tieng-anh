import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Hướng dẫn sử dụng · LênTrình" };

export default function Guide() {
  return (
    <InfoPage title="Hướng dẫn sử dụng" lead="Học đều mỗi ngày một chút. Đây là cách dùng LênTrình hiệu quả nhất.">
      <section>
        <h2>1. Chọn ngôn ngữ</h2>
        <p>Chọn khóa học ở trang đầu. Bạn có thể học nhiều ngôn ngữ và chuyển qua lại từ menu Tài khoản, mỗi ngôn ngữ có tiến độ riêng.</p>
      </section>
      <section>
        <h2>2. Theo lộ trình</h2>
        <p>Trang Lộ trình chia khóa học thành các cấp độ, từ A1 đến C2. Mỗi cấp có các bài học nối nhau và một bài thi cuối cấp. Nút ở đầu trang đưa bạn thẳng tới bài tiếp theo.</p>
      </section>
      <section>
        <h2>3. Trong một bài học</h2>
        <ul>
          <li>Ngữ pháp, từ vựng, hội thoại, nghe, đọc, nói và viết, mỗi phần một tab.</li>
          <li>Cuối bài có phần kiểm tra. Hoàn thành bài sẽ được đánh dấu trên lộ trình.</li>
        </ul>
      </section>
      <section>
        <h2>4. Từ vựng và flashcard</h2>
        <ul>
          <li>Từ được nhóm theo cấp độ và chủ đề. Mở từng chủ đề để học dần, đừng đọc hết một lúc.</li>
          <li>Flashcard mở chế độ tập trung. Phím tắt: <kbd>Space</kbd> lật thẻ, <kbd>←</kbd> ôn lại, <kbd>→</kbd> đã thuộc, <kbd>Esc</kbd> thoát.</li>
        </ul>
      </section>
      <section>
        <h2>5. Bài thi</h2>
        <p>Làm bài thi xếp lớp để biết nên bắt đầu từ cấp nào, hoặc thi từng cấp để kiểm tra sau khi học. Lưới câu hỏi bên cạnh cho biết câu đã trả lời và câu cần xem lại.</p>
      </section>
      <section>
        <h2>6. Tiến độ, chuỗi ngày và mục tiêu tuần</h2>
        <p>Tiến độ được lưu vào tài khoản, nên bạn học tiếp được trên máy khác. Học mỗi ngày để giữ chuỗi ngày học, biểu tượng ngọn lửa trên thanh menu. Bạn có thể đặt mục tiêu số ngày học mỗi tuần và theo dõi huy hiệu ở trang Tiến độ.</p>
      </section>
      <section>
        <h2>7. Luyện nói</h2>
        <p>Cần micro và trình duyệt hỗ trợ nhận giọng nói, ví dụ Chrome hoặc Edge. Nghe phát âm dùng giọng đọc của trình duyệt.</p>
      </section>
      <section>
        <h2>8. Tài khoản và giao diện</h2>
        <p>Mở menu Tài khoản để đăng nhập, đổi giao diện sáng hoặc tối, đổi ngôn ngữ và chuyển hồ sơ. Bài học đầu tiên học thử được không cần đăng nhập, các bài sau và phần từ vựng, IPA cần tài khoản.</p>
      </section>
    </InfoPage>
  );
}
