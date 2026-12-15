import type { Level } from "../lib/types.ts";

const level: Level = {
id: "a2", band: "Cơ bản", name: "Sơ cấp", goal: "Kể chuyện đã qua, mua sắm, hỏi đường và nói về dự định.",
lessons: [
{ id: 1, t: "Cuối tuần vừa rồi",
g: { h: "Thì quá khứ đơn", x: "Kể việc <b>đã xảy ra và đã kết thúc</b>. Động từ thường thêm <b>-ed</b>; nhiều động từ bất quy tắc phải học thuộc (go → went).", f: "S + V-ed / V2 · S + did not + V · Did + S + V?",
  ex: [["I visited my grandparents yesterday.", "Hôm qua tôi thăm ông bà."], ["We went to the beach.", "Chúng tôi đã đi biển."], ["Did you see that film?", "Bạn đã xem phim đó chưa?"]],
  m: "Sau <b>did / didn’t</b> dùng động từ nguyên mẫu: “I didn’t go”, không phải “I didn’t went”." },
v: ["yesterday|/ˈjestədeɪ/|hôm qua|I was busy yesterday.", "last week|/lɑːst wiːk/|tuần trước|I met her last week.", "visit|/ˈvɪzɪt/|thăm|We visited Hoi An.", "beach|/biːtʃ/|bãi biển|The beach was clean.", "buy|/baɪ/|mua (bought)|I bought a hat.", "eat|/iːt/|ăn (ate)|We ate seafood.", "tired|/ˈtaɪəd/|mệt|I was tired after the trip.", "enjoy|/ɪnˈdʒɔɪ/|thích, tận hưởng|Did you enjoy the party?"],
d: ["Sam: Did you have a good weekend?", "Linh: Yes, I went to Vung Tau with my family.", "Sam: What did you do there?", "Linh: We swam and ate a lot of seafood.", "Sam: Did you stay overnight?", "Linh: No, we came home on Sunday evening."],
lq: [["Linh đã đi đâu?", "Vũng Tàu|Đà Lạt|Nha Trang|Huế"], ["Gia đình Linh về nhà khi nào?", "Tối Chủ nhật|Sáng thứ Bảy|Thứ Hai|Tối thứ Sáu"]],
r: "Last Saturday, Phong wanted to cook dinner for his mother. He went to the market and bought fish and vegetables. He cooked for two hours. The fish was a little salty, but his mother smiled and ate everything.",
rq: [["Phong nấu ăn cho ai?", "Mẹ|Bạn gái|Bố|Em"], ["Món cá thế nào?", "Hơi mặn|Quá ngọt|Bị cháy|Nhạt"], ["Phong nấu trong bao lâu?", "2 tiếng|20 phút|1 tiếng|Cả ngày"]],
w: [["Hôm qua tôi đã đi làm.", "I went to work yesterday.|Yesterday I went to work."], ["Cô ấy đã mua một cái mũ.", "She bought a hat."], ["Chúng tôi đã không xem tivi.", "We did not watch TV.|We did not watch television."]],
p: ["Viết 5–7 câu kể về cuối tuần trước của bạn.", "Last weekend I stayed at home. On Saturday I cleaned my room and washed my clothes. In the evening I watched a film. On Sunday I met my friends and we drank coffee. I had a relaxing weekend."],
q: [["She ___ to Hue last month.", "went|goes|go|gone", "last month → quá khứ; go → went."], ["I didn’t ___ him.", "see|saw|seen|seeing", "Sau didn't dùng nguyên mẫu."], ["___ you study last night?", "Did|Do|Were|Are", "Câu hỏi quá khứ dùng did."], ["Quá khứ của “buy” là:", "bought|buyed|brought|buid", "brought là quá khứ của bring."], ["They ___ very happy yesterday.", "were|was|are|did", "They → were."]]
},
{ id: 2, t: "Mua sắm và hỏi giá",
g: { h: "Danh từ đếm được / không đếm được: some, any, much, many", x: "Đếm được (apple → two apples) dùng <b>many</b>; không đếm được (rice, water, money) dùng <b>much</b>. <b>Some</b> cho câu khẳng định và lời mời, <b>any</b> cho phủ định và câu hỏi.", f: "How many + danh từ số nhiều? · How much + danh từ không đếm được?",
  ex: [["How much is this shirt?", "Cái áo này bao nhiêu tiền?"], ["I need some eggs.", "Tôi cần vài quả trứng."], ["We do not have any milk.", "Chúng ta không còn sữa."]],
  m: "money, information, advice <b>không</b> có số nhiều: không viết “informations”." },
v: ["price|/praɪs/|giá|The price is good.", "cheap|/tʃiːp/|rẻ|This bag is cheap.", "expensive|/ɪkˈspensɪv/|đắt|That phone is expensive.", "size|/saɪz/|cỡ|Do you have a bigger size?", "try on|/traɪ ɒn/|mặc thử|Can I try it on?", "pay|/peɪ/|trả tiền|Can I pay by card?", "change|/tʃeɪndʒ/|tiền thừa|Here is your change.", "market|/ˈmɑːkɪt/|chợ|I shop at the market."],
d: ["Seller: Can I help you?", "Mai: Yes, how much is this T-shirt?", "Seller: It is ten dollars.", "Mai: Do you have a smaller size?", "Seller: Sure. Here you are.", "Mai: Great. I will take it."],
lq: [["Áo giá bao nhiêu?", "10 đô|2 đô|20 đô|12 đô"], ["Mai muốn cỡ thế nào?", "Nhỏ hơn|Lớn hơn|Giữ nguyên|Dài hơn"]],
r: "Our neighbourhood market opens at five in the morning. You can buy vegetables, fruit, meat and fish there. The vegetables are cheaper than in the supermarket, but you cannot pay by card, so bring some cash.",
rq: [["Chợ mở lúc mấy giờ?", "5 giờ sáng|9 giờ sáng|5 giờ chiều|6 giờ sáng"], ["So với siêu thị, rau ở chợ thế nào?", "Rẻ hơn|Đắt hơn|Bằng giá|Cũ hơn"], ["Vì sao nên mang tiền mặt?", "Không trả bằng thẻ được|Chợ giảm giá|Không có tiền thừa|Siêu thị yêu cầu"]],
w: [["Cái này bao nhiêu tiền?", "How much is this?|How much is it?"], ["Tôi có thể trả bằng thẻ không?", "Can I pay by card?|Could I pay by card?"], ["Chúng tôi không có chút gạo nào.", "We do not have any rice."]],
p: ["Viết một đoạn hội thoại ngắn mua một món đồ.", "A: Excuse me, how much are these shoes? B: They are thirty dollars. A: Can I try them on? B: Of course. A: They fit well. I will take them."],
q: [["How ___ water do you drink?", "much|many|long|any", "water không đếm được."], ["There aren’t ___ apples.", "any|some|much|a", "Phủ định dùng any."], ["How ___ people are there?", "many|much|any|lot", "people đếm được."], ["Would you like ___ tea?", "some|any|many|a", "Lời mời dùng some."], ["Trái nghĩa với “cheap”:", "expensive|small|free|new"]]
},
{ id: 3, t: "Dự định tương lai",
g: { h: "be going to và will", x: "<b>be going to</b>: việc đã định trước. <b>will</b>: quyết định ngay lúc nói, lời hứa, dự đoán.", f: "S + am/is/are going to + V · S + will + V",
  ex: [["I am going to visit Japan next year.", "Năm sau tôi định đi Nhật."], ["It is very hot. I will open the window.", "Nóng quá, để tôi mở cửa sổ."], ["I will call you tonight.", "Tối nay tôi sẽ gọi bạn."]],
  m: "Không viết “I will to go”. Sau will là động từ nguyên mẫu không “to”." },
v: ["plan|/plæn/|kế hoạch|What are your plans?", "next|/nekst/|tới, kế tiếp|See you next week.", "travel|/ˈtrævl/|du lịch|I want to travel.", "ticket|/ˈtɪkɪt/|vé|I booked a ticket.", "holiday|/ˈhɒlədeɪ/|kỳ nghỉ|Our holiday starts soon.", "save money|/seɪv ˈmʌni/|tiết kiệm tiền|I am saving money.", "probably|/ˈprɒbəbli/|có lẽ|It will probably rain.", "promise|/ˈprɒmɪs/|hứa|I promise I will help."],
d: ["Nam: What are you going to do this summer?", "Emma: I am going to travel to Sa Pa.", "Nam: That sounds great. Have you got a ticket?", "Emma: Not yet. I will book it tonight.", "Nam: Take a warm jacket with you.", "Emma: Good idea, I will."],
lq: [["Emma định đi đâu?", "Sa Pa|Phú Quốc|Đà Nẵng|Hà Nội"], ["Khi nào Emma đặt vé?", "Tối nay|Đã đặt rồi|Tuần sau|Mùa hè"]],
r: "Hung has a plan. Next year he is going to study in Australia. He is saving money and taking an English course three evenings a week. He thinks life there will be difficult at first, but he is excited.",
rq: [["Hùng sẽ học ở đâu?", "Úc|Mỹ|Canada|Anh"], ["Anh học tiếng Anh mấy buổi một tuần?", "3|2|5|7"], ["Hùng nghĩ lúc đầu cuộc sống sẽ ra sao?", "Khó khăn|Dễ dàng|Nhàm chán|Rẻ"]],
w: [["Tôi sẽ gọi cho bạn.", "I will call you.|I will phone you."], ["Cô ấy định học tiếng Nhật.", "She is going to study Japanese.|She is going to learn Japanese."], ["Ngày mai trời sẽ mưa.", "It will rain tomorrow.|Tomorrow it will rain.|It is going to rain tomorrow."]],
p: ["Viết 5–7 câu về dự định trong năm tới của bạn.", "Next year I am going to improve my English. I am going to study for thirty minutes every day. I will also watch films in English. I think it will not be easy, but I will not give up."],
q: [["The phone is ringing. — I ___ answer it.", "will|am going|going to|am", "Quyết định tức thời → will."], ["We bought tickets. We ___ see a show.", "are going to|will to|going|go to", "Đã sắp xếp trước."], ["I think it will ___ sunny.", "be|is|being|to be", "Sau will dùng nguyên mẫu."], ["She ___ going to move.", "is|are|am|will", "She → is."], ["“Tiết kiệm tiền” là:", "save money|keep time|spend money|lose money"]]
}
]
};

export default level;
