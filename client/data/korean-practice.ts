import type { Lesson } from "../lib/types.ts";

export default [
  {
    id: 3, t: "Hỏi giá ở cửa hàng",
    scenario: "Bạn xem hai món trong cửa hàng tiện lợi. Hãy hỏi giá, nghe số tiền rồi nói bạn muốn mua món nào.",
    g: {
      h: "이거 얼마예요?",
      x: "Dùng <b>이거</b> để chỉ món ở gần mình và <b>얼마예요?</b> để hỏi giá. Khi nghe giá, chú ý số tiền đứng trước <b>원</b>.",
      f: "이거 얼마예요? → 삼천 원이에요.",
      ex: [["이 가방은 얼마예요?", "Cái túi này giá bao nhiêu?"], ["공책은 삼천 원이에요.", "Quyển vở giá 3.000 won."]],
      m: "삼천 là 3.000, 오천 là 5.000. 원 là đơn vị tiền.",
    },
    v: [
      "얼마예요|eolmayeyo|giá bao nhiêu|이거 얼마예요?",
      "공책|gongchaek|quyển vở|이 공책은 삼천 원이에요.",
      "가방|gabang|cái túi|이 가방은 오천 원이에요.",
      "삼천 원|samcheon won|3.000 won|삼천 원이에요.",
      "오천 원|ocheon won|5.000 won|저 가방은 오천 원이에요.",
    ],
    d: ["Jisu: 안녕하세요. 이 공책은 얼마예요?", "Minji: 삼천 원이에요.", "Jisu: 저 가방은요?", "Minji: 오천 원이에요.", "Jisu: 그럼 공책 주세요."],
    lq: [
      ["Quyển vở giá bao nhiêu?", "3.000 won|5.000 won|8.000 won", "삼천 원 là 3.000 won."],
      ["Jisu chọn món gì?", "Quyển vở|Cái túi|Cả hai món", "공책 주세요 là cho tôi quyển vở."],
    ],
    r: "파란 공책은 삼천 원이에요. 빨간 공책은 사천 원이에요. 이 가방은 오천 원이에요.",
    rq: [
      ["Vở xanh giá bao nhiêu?", "3.000 won|4.000 won|5.000 won", "파란 공책 là vở xanh."],
      ["Món nào giá 5.000 won?", "Cái túi|Vở đỏ|Vở xanh", "가방 là cái túi."],
    ],
    w: [["Cái này giá bao nhiêu?", "이거 얼마예요?|이건 얼마예요?|이거는 얼마예요?"], ["Quyển vở giá 3.000 won.", "공책은 삼천 원이에요.|공책은 3000원이에요."]],
    p: ["Viết hai lượt hội thoại để hỏi và trả lời giá một quyển vở.", "이 공책은 얼마예요?\n삼천 원이에요."],
    q: [
      ["Chọn câu hỏi giá.", "이거 얼마예요?|이거 공책이에요.|이거 주세요."],
      ["삼천 원 là bao nhiêu?", "3.000 won|5.000 won|300 won"],
      ["Mua quyển vở vừa xem, bạn nói gì?", "공책 주세요.|공책은 없어요.|공책은 얼마예요?"],
      ["Điền vào chỗ trống. 이 가방은 ___?", "얼마예요|몇 시예요|감사합니다"],
    ],
  },
  {
    id: 4, t: "Hỏi giờ mở cửa",
    scenario: "Bạn định ghé một cửa hàng vào buổi sáng. Hãy hỏi họ mở lúc mấy giờ và mở đến khi nào.",
    g: {
      h: "몇 시에 문을 열어요?",
      x: "Dùng <b>몇 시에</b> để hỏi vào mấy giờ và <b>문을 열어요</b> để nói mở cửa. Dùng <b>부터</b> ở mốc bắt đầu và <b>까지</b> ở mốc kết thúc.",
      f: "오전 열 시부터 오후 여섯 시까지 열어요.",
      ex: [["몇 시에 문을 열어요?", "Mấy giờ mở cửa?"], ["오후 여섯 시까지 열어요.", "Mở đến 6 giờ chiều."]],
      m: "오전 là giờ trước trưa, 오후 là giờ sau trưa. 열 시 là 10 giờ và 여섯 시 là 6 giờ.",
    },
    v: [
      "몇 시|myeot si|mấy giờ|몇 시에 문을 열어요?",
      "열어요|yeoreoyo|mở|오전 열 시에 문을 열어요.",
      "오전|ojeon|buổi sáng, trước trưa|오전 열 시부터 열어요.",
      "오후|ohu|buổi chiều, sau trưa|오후 여섯 시까지 열어요.",
      "닫아요|dadayo|đóng|오후 여섯 시에 문을 닫아요.",
    ],
    d: ["Minji: 몇 시에 문을 열어요?", "Jisu: 오전 열 시에 열어요.", "Minji: 몇 시까지 열어요?", "Jisu: 오후 여섯 시까지 열어요."],
    lq: [
      ["Cửa hàng mở lúc nào?", "10 giờ sáng|6 giờ sáng|10 giờ tối", "오전 열 시 là 10 giờ sáng."],
      ["Cửa hàng mở đến lúc nào?", "6 giờ chiều|10 giờ sáng|6 giờ sáng", "오후 여섯 시 là 6 giờ chiều."],
    ],
    r: "월요일부터 금요일까지 오전 열 시에 문을 열어요. 토요일에는 오전 열한 시에 열어요. 일요일에는 쉬어요.",
    rq: [
      ["Thứ Bảy cửa hàng mở lúc nào?", "11 giờ sáng|10 giờ sáng|6 giờ chiều", "토요일 là thứ Bảy và 열한 시 là 11 giờ."],
      ["Ngày nào cửa hàng nghỉ?", "Chủ nhật|Thứ Sáu|Thứ Bảy", "일요일에는 쉬어요 nghĩa là nghỉ Chủ nhật."],
    ],
    w: [["Mấy giờ mở cửa?", "몇 시에 문을 열어요?|몇 시에 열어요?"], ["Mở đến 6 giờ chiều.", "오후 여섯 시까지 열어요.|오후 여섯 시까지 문을 열어요."]],
    p: ["Hỏi giờ mở cửa và trả lời theo lịch thứ Bảy ở phần đọc.", "몇 시에 문을 열어요?\n토요일에는 오전 열한 시에 열어요."],
    q: [
      ["Chọn câu để hỏi giờ mở cửa.", "몇 시에 문을 열어요?|이거 얼마예요?|몇 명이에요?"],
      ["오전 열 시 là lúc nào?", "10 giờ sáng|10 giờ tối|6 giờ sáng"],
      ["Điền trợ từ đánh dấu giờ kết thúc. 오후 여섯 시 ___ 열어요.", "까지|부터|도"],
      ["Cửa hàng mở 10 giờ sáng đến 6 giờ chiều. Giờ nào bạn có thể đến?", "3 giờ chiều|8 giờ sáng|7 giờ tối"],
    ],
  },
] satisfies Lesson[];
