import type { Level } from "../lib/types.ts";

export default {
  id: "nhap-mon", band: "Nhập môn", name: "Tiếng Hàn từ đầu",
  goal: "Chào hỏi, giới thiệu tên, gọi món, hỏi giá và hỏi giờ mở cửa bằng những mẫu câu ngắn.",
  lessons: [
    {
      id: 1, t: "Chào hỏi và giới thiệu bản thân",
      g: {
        h: "저는 …이에요 / 예요",
        x: "저는 đặt «tôi» làm chủ đề. Dùng 이에요 sau danh từ kết thúc bằng phụ âm và 예요 sau danh từ kết thúc bằng nguyên âm.",
        f: "저는 + danh từ + 이에요 / 예요.",
        ex: [["저는 학생이에요.", "Tôi là sinh viên."], ["저는 지수예요.", "Tôi là Jisu."]],
        m: "학생 kết thúc bằng phụ âm nên dùng 학생이에요.",
      },
      v: [
        "안녕하세요|annyeonghaseyo|xin chào lịch sự|안녕하세요. 저는 지수예요.",
        "저|jeo|tôi, cách nói khiêm nhường|저는 학생이에요.",
        "학생|haksaeng|học sinh, sinh viên|저는 학생이에요.",
        "선생님|seonsaengnim|thầy, cô giáo|선생님, 안녕하세요.",
        "반가워요|bangawoyo|rất vui được gặp bạn|안녕하세요. 반가워요.",
      ],
      d: ["Jisu: 안녕하세요. 저는 지수예요.", "Minji: 안녕하세요. 저는 민지예요.", "Jisu: 반가워요."],
      lq: [["Người nói đầu tiên tên gì?", "Jisu|Minji|Linh", "지수 là tên Jisu."]],
      r: "안녕하세요. 저는 민지예요. 학생이에요. 반가워요.",
      rq: [["Minji giới thiệu mình là gì?", "Sinh viên|Giáo viên|Chủ quán", "학생 là học sinh hoặc sinh viên."]],
      w: [["Tôi là sinh viên.", "저는 학생이에요."], ["Tôi là Jisu.", "저는 지수예요."]],
      p: ["Viết một lời chào và giới thiệu tên của bạn.", "안녕하세요. 저는 지수예요. 반가워요."],
      q: [
        ["Cách chào lịch sự là gì?", "안녕하세요|학생|저", "안녕하세요 là cách chào lịch sự phổ biến."],
        ["Chọn đuôi phù hợp sau 학생.", "이에요|예요|주세요", "학생 kết thúc bằng phụ âm."],
        ["저는 지수예요. nghĩa là gì?", "Tôi là Jisu.|Tôi là sinh viên.|Chào buổi sáng.", "지수 là tên của người nói."],
      ],
    },
    {
      id: 2, t: "Gọi món bằng 주세요",
      g: {
        h: "Tên món + 주세요",
        x: "주세요 là cách nói lịch sự khi nhờ ai đưa cho mình một món. Có thể thêm 한 잔 khi gọi một ly đồ uống.",
        f: "Tên món + 주세요.",
        ex: [["물 주세요.", "Cho tôi nước, làm ơn."], ["커피 한 잔 주세요.", "Cho tôi một ly cà phê."]],
        m: "Khi gọi đồ uống, một ly là 한 잔, không nói 하나 잔.",
      },
      v: [
        "물|mul|nước|물 주세요.",
        "차|cha|trà|차 한 잔 주세요.",
        "커피|keopi|cà phê|커피 한 잔 주세요.",
        "한 잔|han jan|một ly hoặc một tách|차 한 잔 주세요.",
        "감사합니다|gamsahamnida|xin cảm ơn|감사합니다.",
      ],
      d: ["Jisu: 안녕하세요. 차 한 잔 주세요.", "Minji: 네, 여기 있어요.", "Jisu: 감사합니다."],
      lq: [["Jisu gọi gì?", "Một ly trà|Một ly cà phê|Hai ly nước", "차 là trà, 한 잔 là một ly."]],
      r: "커피 한 잔 주세요. 물도 주세요. 감사합니다.",
      rq: [["Người nói gọi thêm gì ngoài cà phê?", "Nước|Trà|Sữa", "물도 주세요 nghĩa là cho tôi nước nữa."]],
      w: [["Cho tôi nước, làm ơn.", "물 주세요.|물을 주세요."], ["Cho tôi một ly cà phê.", "커피 한 잔 주세요."]],
      p: ["Gọi một ly đồ uống và cảm ơn.", "안녕하세요. 차 한 잔 주세요. 감사합니다."],
      q: [
        ["Mẫu nào dùng để yêu cầu một món?", "주세요|반가워요|예요", "주세요 diễn đạt yêu cầu lịch sự."],
        ["커피 한 잔 là gì?", "Một ly cà phê|Hai ly trà|Một chai nước", "한 잔 là một ly hoặc tách."],
        ["물 주세요. nghĩa là gì?", "Cho tôi nước.|Cho tôi trà.|Xin cảm ơn.", "물 là nước."],
      ],
    },
  ],
} satisfies Level;
