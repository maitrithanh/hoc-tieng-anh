export type Review = { name: string; role?: string; rating: 1 | 2 | 3 | 4 | 5; text: string };

/**
 * Đánh giá hiện trên trang chọn ngôn ngữ dưới dạng thanh trượt tự chạy; để trống thì phần này bị ẩn.
 *
 * ⚠ ĐÂY LÀ DỮ LIỆU MẪU để xem giao diện (tên và nội dung do người làm trang viết, không phải người học thật).
 * Trước khi phát hành, hãy thay bằng đánh giá thật và đã được người viết đồng ý, hoặc đổi thành [].
 */
export const REVIEWS: Review[] = [
  { name: "Minh Anh", role: "Đang học A2", rating: 5, text: "Mỗi ngày một bài ngắn nên mình học đều được cả tháng nay. Không còn cảm giác ngợp như trước." },
  { name: "Quốc Bảo", role: "Đang học B1", rating: 5, text: "Phần luyện nghe và nói nằm ngay trong bài, không phải mở thêm app nào khác." },
  { name: "Thu Hà", role: "Đang học A1", rating: 4, text: "Lộ trình rõ ràng, nhìn là biết mình đang ở đâu và bài tiếp theo là gì." },
  { name: "Đức Long", role: "Đang học B2", rating: 5, text: "Flashcard chia theo chủ đề giúp mình nhớ từ lâu hơn hẳn việc học danh sách dài." },
  { name: "Ngọc Lan", role: "Đang học A2", rating: 5, text: "Bài thi cuối cấp giúp mình biết chắc đã vững chưa trước khi sang cấp mới." },
  { name: "Hoàng Nam", role: "Đang học C1", rating: 4, text: "Nội dung có chiều sâu, giao diện sạch nên học lâu cũng không mệt mắt." },
  { name: "Phương Linh", role: "Đang học tiếng Nhật", rating: 5, text: "Chuỗi ngày học làm mình có động lực quay lại mỗi tối, dù chỉ 10 phút." },
  { name: "Gia Huy", role: "Đang học B1", rating: 5, text: "Chế độ flashcard toàn màn hình rất tập trung, ôn một lượt là xong." },
];
