import type { Lesson } from "../lib/types.ts";

export default [
  {
    id: 3, t: "Hỏi giá ở cửa hàng",
    scenario: "Bạn muốn mua sổ ở một cửa hàng. Hãy hỏi giá, nghe số tiền rồi chọn món phù hợp.",
    g: {
      h: "これはいくらですか",
      x: "Dùng <b>これ</b> khi chỉ món ở gần mình, rồi thêm <b>いくらですか</b> để hỏi giá. Người bán trả lời bằng số tiền theo sau bởi <b>円</b>.",
      f: "これはいくらですか。 → 三百円です。",
      ex: [["これはいくらですか。", "Cái này giá bao nhiêu?"], ["ノートは三百円です。", "Quyển sổ giá 300 yên."]],
      m: "三百 đọc là さんびゃく. Nếu đã biết tên món, bạn có thể dùng tên món thay これ.",
    },
    v: [
      "いくら|ikura|bao nhiêu tiền|これはいくらですか。",
      "ノート|nōto|quyển sổ|このノートはいくらですか。",
      "三百円|sanbyaku-en|300 yên|ノートは三百円です。",
      "五百円|gohyaku-en|500 yên|そのかばんは五百円です。",
      "お願いします|onegai shimasu|làm ơn, dùng khi nhờ hoặc chọn món|このノートをお願いします。",
    ],
    d: ["Linh: すみません。このノートはいくらですか。", "Mika: 三百円です。", "Linh: あのかばんはいくらですか。", "Mika: 五百円です。", "Linh: じゃあ、ノートをお願いします。"],
    lq: [
      ["Quyển sổ giá bao nhiêu?", "300 yên|500 yên|800 yên", "Người bán nói 三百円です。"],
      ["Cuối cùng Linh chọn gì?", "Quyển sổ|Cái túi|Cả hai món", "Linh chọn ノート."],
    ],
    r: "このかばんは五百円です。この青いノートは三百円です。赤いノートは四百円です。",
    rq: [
      ["Sổ xanh giá bao nhiêu?", "300 yên|400 yên|500 yên", "青いノート đi với 三百円."],
      ["Món nào giá 400 yên?", "Sổ đỏ|Sổ xanh|Cái túi", "赤いノート là sổ đỏ."],
    ],
    w: [["Cái này giá bao nhiêu?", "これはいくらですか。|これ、いくらですか。"], ["Quyển sổ giá 300 yên.", "ノートは三百円です。|ノートは300円です。"]],
    p: ["Viết hai lượt hội thoại để hỏi và trả lời giá một quyển sổ.", "このノートはいくらですか。\n三百円です。"],
    q: [
      ["Chọn câu dùng khi hỏi giá.", "これはいくらですか。|これは何ですか。|これはノートです。"],
      ["三百円です。 là bao nhiêu?", "300 yên|500 yên|30 yên", "三百 là 300."],
      ["Bạn muốn chọn quyển sổ vừa xem. Nói thế nào?", "このノートをお願いします。|ノートは何ですか。|このノートは三百円です。"],
      ["Điền vào chỗ trống. このノートは ___ ですか。", "いくら|学生|朝", "いくら dùng để hỏi giá."],
    ],
  },
  {
    id: 4, t: "Hỏi giờ mở cửa",
    scenario: "Bạn định đến một cửa hàng. Hãy hỏi giờ mở cửa và chọn giờ đến khi cửa hàng còn hoạt động.",
    g: {
      h: "何時から何時までですか",
      x: "Dùng <b>から</b> sau giờ bắt đầu và <b>まで</b> sau giờ kết thúc. Dùng <b>午前</b> cho buổi sáng và <b>午後</b> cho giờ sau trưa.",
      f: "午前十時から午後六時までです。",
      ex: [["お店は何時からですか。", "Cửa hàng mở từ mấy giờ?"], ["午後六時までです。", "Đến 6 giờ chiều."]],
      m: "Trong khoảng giờ, đặt から sau mốc đầu và まで sau mốc cuối.",
    },
    v: [
      "何時|nanji|mấy giờ|お店は何時からですか。",
      "午前|gozen|buổi sáng, trước trưa|午前十時からです。",
      "午後|gogo|buổi chiều, sau trưa|午後六時までです。",
      "お店|omise|cửa hàng|このお店は午後六時までです。",
      "何時まで|nanji made|đến mấy giờ|今日は何時までですか。",
    ],
    d: ["Linh: すみません、お店は何時からですか。", "Mika: 午前十時からです。", "Linh: 何時までですか。", "Mika: 午後六時までです。"],
    lq: [
      ["Cửa hàng mở từ khi nào?", "10 giờ sáng|6 giờ sáng|10 giờ tối", "午前十時 là 10 giờ sáng."],
      ["Cửa hàng mở đến khi nào?", "6 giờ chiều|10 giờ sáng|6 giờ sáng", "午後六時 là 6 giờ chiều."],
    ],
    r: "月曜日から金曜日まで、午前十時から午後六時までです。土曜日は午前十一時から午後四時までです。日曜日は休みです。",
    rq: [
      ["Thứ Bảy cửa hàng mở lúc mấy giờ?", "11 giờ sáng|10 giờ sáng|4 giờ chiều", "土曜日 là thứ Bảy, 午前十一時 là 11 giờ sáng."],
      ["Ngày nào cửa hàng nghỉ?", "Chủ nhật|Thứ Bảy|Thứ Hai", "日曜日は休みです nghĩa là Chủ nhật nghỉ."],
    ],
    w: [["Cửa hàng mở từ mấy giờ?", "お店は何時からですか。|店は何時からですか。"], ["Từ 10 giờ sáng đến 6 giờ chiều.", "午前十時から午後六時までです。|午前10時から午後6時までです。"]],
    p: ["Hỏi giờ mở cửa và trả lời theo bảng giờ thứ Bảy.", "お店は何時から何時までですか。\n午前十一時から午後四時までです。"],
    q: [
      ["Chọn câu hỏi giờ bắt đầu.", "何時からですか。|何時までですか。|いくらですか。"],
      ["午前十時 là lúc nào?", "10 giờ sáng|10 giờ tối|12 giờ trưa"],
      ["Chỗ trống nào biểu thị giờ kết thúc? 午前十時から午後六時 ___ です。", "まで|から|を"],
      ["Mở từ 10 giờ sáng đến 6 giờ chiều. Chọn giờ có thể đến.", "4 giờ chiều|8 giờ sáng|7 giờ tối"],
    ],
  },
] satisfies Lesson[];
