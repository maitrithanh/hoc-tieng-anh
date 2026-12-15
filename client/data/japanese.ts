import type { Level } from "../lib/types.ts";

export default {
  id: "nhap-mon", band: "Nhập môn", name: "Tiếng Nhật từ đầu",
  goal: "Chào hỏi, giới thiệu tên, gọi đồ uống, hỏi giá và hỏi giờ mở cửa bằng câu lịch sự.",
  lessons: [
    {
      id: 1, t: "Chào hỏi và giới thiệu tên",
      g: {
        h: "A は B です",
        x: "Dùng は để đánh dấu chủ đề và です để kết thúc câu giới thiệu lịch sự. Trong mẫu này, は đọc là wa.",
        f: "私は + tên + です。",
        ex: [["私はリンです。", "Tôi là Linh."], ["はじめまして。", "Rất vui được gặp bạn lần đầu."]],
        m: "はじめまして dùng khi gặp lần đầu. Lời chào ban ngày là こんにちは.",
      },
      v: [
        "こんにちは|konnichiwa|xin chào ban ngày|こんにちは、リンです。",
        "はじめまして|hajimemashite|rất vui được gặp bạn lần đầu|はじめまして。私はリンです。",
        "私|watashi|tôi|私はリンです。",
        "学生|gakusei|học sinh, sinh viên|私は学生です。",
        "よろしくお願いします|yoroshiku onegaishimasu|mong được bạn giúp đỡ, lời kết khi giới thiệu|リンです。よろしくお願いします。",
      ],
      d: ["Linh: はじめまして。私はリンです。", "Yui: はじめまして。私はゆいです。", "Linh: よろしくお願いします。"],
      lq: [["Người thứ nhất tên gì?", "Linh|Yui|Mai", "リン là cách viết tên Linh trong đoạn hội thoại."]],
      r: "はじめまして。私はゆいです。学生です。よろしくお願いします。",
      rq: [["Yui là ai?", "Sinh viên|Giáo viên|Nhân viên quán", "学生 có nghĩa là học sinh hoặc sinh viên."]],
      w: [["Tôi là Linh.", "私はリンです。|わたしはリンです。|リンです。"], ["Xin chào ban ngày.", "こんにちは。"]],
      p: ["Viết lời chào và một câu giới thiệu tên của bạn.", "はじめまして。私はリンです。よろしくお願いします。"],
      q: [
        ["Từ nào dùng khi gặp lần đầu?", "はじめまして|学生|水", "はじめまして mở đầu lời tự giới thiệu lần đầu."],
        ["Trợ từ は trong 私は đọc thế nào?", "wa|ha|ka", "Khi là trợ từ chỉ chủ đề, は đọc là wa."],
        ["Câu nào có nghĩa “Tôi là sinh viên”?", "私は学生です。|私は水です。|こんにちは。", "学生 là học sinh hoặc sinh viên."],
      ],
    },
    {
      id: 2, t: "Gọi đồ uống trong quán",
      g: {
        h: "Danh từ を ください",
        x: "Dùng を ください để lịch sự yêu cầu một món. Trợ từ を trong mẫu này đọc là o.",
        f: "Tên món + を + ください。",
        ex: [["お茶をください。", "Cho tôi trà, làm ơn."], ["水をください。", "Cho tôi nước, làm ơn."]],
        m: "すみません giúp gọi sự chú ý lịch sự trước khi đặt món.",
      },
      v: [
        "お茶|ocha|trà|お茶をください。",
        "水|mizu|nước|水をください。",
        "コーヒー|kōhī|cà phê|コーヒーをください。",
        "すみません|sumimasen|xin lỗi, xin phép gọi sự chú ý|すみません。水をください。",
        "ありがとうございます|arigatō gozaimasu|xin cảm ơn|ありがとうございます。",
      ],
      d: ["Linh: すみません。お茶をください。", "Yui: はい。どうぞ。", "Linh: ありがとうございます。"],
      lq: [["Linh gọi món gì?", "Trà|Nước|Cà phê", "お茶 có nghĩa là trà."]],
      r: "すみません。コーヒーをください。水もください。ありがとうございます。",
      rq: [["Ngoài cà phê, người nói gọi thêm gì?", "Nước|Trà|Sữa", "水もください nghĩa là cho tôi nước nữa."]],
      w: [["Cho tôi nước, làm ơn.", "水をください。|みずをください。"], ["Cho tôi cà phê, làm ơn.", "コーヒーをください。"]],
      p: ["Viết cách gọi một món đồ uống rồi cảm ơn.", "すみません。お茶をください。ありがとうございます。"],
      q: [
        ["Câu nào dùng để gọi trà?", "お茶をください。|水をください。|学生です。", "お茶 là trà."],
        ["Trợ từ nào đứng sau tên món?", "を|です|に", "Mẫu bài này là danh từ + を + ください."],
        ["Cách nói cảm ơn lịch sự là gì?", "ありがとうございます|すみません|こんにちは", "ありがとうございます là lời cảm ơn lịch sự."],
      ],
    },
  ],
} satisfies Level;
