import type { Level } from "../lib/types.ts";

const level: Level = {
id: "a1", band: "Cơ bản", name: "Người mới bắt đầu", goal: "Giới thiệu bản thân, nói về gia đình và một ngày của mình.",
lessons: [
{ id: 1, t: "Chào hỏi và giới thiệu bản thân",
g: { h: "Động từ “to be”: am / is / are", x: "“To be” nghĩa là <b>là, thì, ở</b>. Tiếng Việt hay bỏ (“Tôi mệt”), nhưng tiếng Anh bắt buộc phải có: I <b>am</b> tired.", f: "I am · He / She / It is · You / We / They are",
  ex: [["I am a student.", "Tôi là học sinh."], ["She is from Hue.", "Cô ấy đến từ Huế."], ["Are you busy?", "Bạn có bận không?"]],
  m: "Đừng viết “I student”. Phải là “I am <b>a</b> student” (có cả am và a)." },
v: ["name|/neɪm/|tên|My name is Lan.", "student|/ˈstjuːdnt/|học sinh, sinh viên|I am a student.", "teacher|/ˈtiːtʃər/|giáo viên|He is a teacher.", "country|/ˈkʌntri/|đất nước|Vietnam is a beautiful country.", "city|/ˈsɪti/|thành phố|I live in a big city.", "friend|/frend/|bạn bè|This is my friend.", "nice|/naɪs/|vui, dễ chịu|Nice to meet you.", "from|/frɒm/|đến từ|Where are you from?"],
d: ["Anna: Hello, my name is Anna.", "Minh: Hi Anna, I am Minh.", "Anna: Where are you from?", "Minh: I am from Vietnam.", "Anna: Nice to meet you."],
lq: [["Minh đến từ đâu?", "Việt Nam|Nhật Bản|Anh|Hàn Quốc"], ["Người nói đầu tiên tên gì?", "Anna|Lan|Mary|Nam"]],
r: "Hello! My name is Tom. I am twenty years old. I am from London. I am a student. My best friend is Mai. She is from Da Nang. She is a teacher.",
rq: [["Tom bao nhiêu tuổi?", "20|12|22|30", "“twenty” = 20."], ["Mai làm nghề gì?", "Giáo viên|Sinh viên|Bác sĩ|Ca sĩ", "“She is a teacher.”"], ["Tom đến từ đâu?", "London|Da Nang|Hanoi|Paris", "“I am from London.”"]],
w: [["Tôi là sinh viên.", "I am a student."], ["Cô ấy đến từ Việt Nam.", "She is from Vietnam.|She comes from Vietnam."], ["Họ là bạn của tôi.", "They are my friends."]],
p: ["Viết 3–5 câu giới thiệu bản thân: tên, tuổi, quê, công việc.", "Hi! My name is Linh. I am 19 years old. I am from Can Tho. I am a student."],
q: [["I ___ a doctor.", "am|is|are|be", "Chủ ngữ I đi với am."], ["They ___ from Japan.", "are|is|am|be", "They đi với are."], ["___ he your brother?", "Is|Are|Am|Do", "Câu hỏi: đưa be lên đầu; he đi với is."], ["“Rất vui được gặp bạn” là:", "Nice to meet you.|How are you?|See you later.|Good night."], ["She ___ not at home.", "is|are|am|do", "Phủ định: is not (isn't)."]]
},
{ id: 2, t: "Gia đình của tôi",
g: { h: "Tính từ sở hữu và sở hữu cách ’s", x: "Muốn nói “của ai”, đặt tính từ sở hữu <b>trước</b> danh từ. Với tên người, thêm <b>’s</b>.", f: "my · your · his · her · its · our · their + danh từ / Nam’s house",
  ex: [["This is my mother.", "Đây là mẹ tôi."], ["His name is Nam.", "Tên anh ấy là Nam."], ["Lan’s father is a driver.", "Bố của Lan là tài xế."]],
  m: "his = của anh ấy, her = của cô ấy. Chọn theo <b>người sở hữu</b>, không theo vật được sở hữu." },
v: ["family|/ˈfæməli/|gia đình|My family is small.", "father|/ˈfɑːðər/|bố|My father is tall.", "mother|/ˈmʌðər/|mẹ|My mother cooks well.", "brother|/ˈbrʌðər/|anh, em trai|I have one brother.", "sister|/ˈsɪstər/|chị, em gái|Her sister is ten.", "parents|/ˈpeərənts/|bố mẹ|My parents are at work.", "young|/jʌŋ/|trẻ|My aunt is young.", "house|/haʊs/|ngôi nhà|Our house is near the park."],
d: ["Ben: Is this your family?", "Hoa: Yes. This is my father and this is my mother.", "Ben: Who is the little boy?", "Hoa: He is my brother. His name is Bin.", "Ben: How old is he?", "Hoa: He is five."],
lq: [["Cậu bé là gì của Hoa?", "Em trai|Con trai|Anh họ|Bạn"], ["Bin mấy tuổi?", "5|9|15|4"]],
r: "I have a small family. My father is a doctor and my mother is a nurse. I have one sister. Her name is Vy. She is eight. We have a cat. Its name is Miu.",
rq: [["Mẹ của người viết làm gì?", "Y tá|Bác sĩ|Giáo viên|Nội trợ"], ["Vy bao nhiêu tuổi?", "8|18|6|5"], ["Miu là gì?", "Con mèo|Con chó|Em gái|Ngôi nhà"]],
w: [["Đây là mẹ tôi.", "This is my mother.|This is my mom."], ["Tên cô ấy là Hoa.", "Her name is Hoa."], ["Nhà của chúng tôi thì nhỏ.", "Our house is small."]],
p: ["Viết 4–6 câu về gia đình bạn.", "There are four people in my family. My father is a farmer. My mother is a teacher. I have one brother. His name is Tuan."],
q: [["This is Mary. ___ bag is red.", "Her|His|She|Its", "Mary là nữ → her."], ["We love ___ parents.", "our|we|us|ours", "Đứng trước danh từ dùng our."], ["___ is this? — It is Nam’s.", "Whose|Who|Who’s|What", "Whose = của ai."], ["“Con gái của con trai tôi” là my son’s ___", "daughter|son|sister|mother"], ["Tom has a dog. ___ name is Lucky.", "Its|It’s|His is|It", "Its = của nó; It’s = it is."]]
},
{ id: 3, t: "Một ngày của tôi",
g: { h: "Thì hiện tại đơn", x: "Dùng cho <b>thói quen</b> và <b>sự thật</b>. Với he / she / it, động từ thêm <b>-s / -es</b>. Câu phủ định và câu hỏi mượn <b>do / does</b>.", f: "S + V(s/es) · S + do/does not + V · Do/Does + S + V?",
  ex: [["I get up at six.", "Tôi dậy lúc 6 giờ."], ["He goes to work by bus.", "Anh ấy đi làm bằng xe buýt."], ["Does she like coffee?", "Cô ấy có thích cà phê không?"]],
  m: "Đã có <b>does</b> thì động từ trở về nguyên mẫu: “Does she like”, không phải “Does she likes”." },
v: ["get up|/ɡet ʌp/|thức dậy|I get up early.", "breakfast|/ˈbrekfəst/|bữa sáng|I have breakfast at seven.", "work|/wɜːk/|làm việc|She works in a bank.", "study|/ˈstʌdi/|học|We study English.", "usually|/ˈjuːʒuəli/|thường xuyên|I usually walk to school.", "evening|/ˈiːvnɪŋ/|buổi tối|I read in the evening.", "go to bed|/ɡəʊ tə bed/|đi ngủ|He goes to bed at ten.", "weekend|/ˌwiːkˈend/|cuối tuần|What do you do at the weekend?"],
d: ["Kate: What time do you get up?", "Duc: I usually get up at six.", "Kate: Do you have breakfast at home?", "Duc: No, I have breakfast at school.", "Kate: What do you do in the evening?", "Duc: I study English and watch TV."],
lq: [["Đức thường dậy lúc mấy giờ?", "6 giờ|7 giờ|5 giờ|10 giờ"], ["Đức ăn sáng ở đâu?", "Ở trường|Ở nhà|Ở quán|Không ăn"]],
r: "My sister Nga is a nurse. She gets up at five. She drinks a cup of tea and goes to the hospital. She does not work on Sundays. On Sundays she visits our grandmother.",
rq: [["Nga làm việc ở đâu?", "Bệnh viện|Trường học|Ngân hàng|Quán trà"], ["Nga uống gì buổi sáng?", "Trà|Cà phê|Sữa|Nước cam"], ["Chủ nhật Nga làm gì?", "Thăm bà|Đi làm|Đi học|Ngủ cả ngày"]],
w: [["Tôi dậy lúc sáu giờ.", "I get up at six.|I get up at 6.|I get up at six o'clock."], ["Anh ấy không thích sữa.", "He does not like milk."], ["Bạn có học tiếng Anh không?", "Do you study English?|Do you learn English?"]],
p: ["Viết 5 câu về một ngày bình thường của bạn.", "I get up at six. I have breakfast with my family. I go to work at seven. In the evening I cook dinner. I go to bed at eleven."],
q: [["He ___ football every Sunday.", "plays|play|playing|is play", "He → động từ thêm -s."], ["___ you like tea?", "Do|Does|Are|Is", "You đi với do."], ["My mother ___ not watch TV.", "does|do|is|are", "Mother = she → does."], ["Cách viết đúng ngôi thứ ba của “go”:", "goes|gos|gooes|go’s"], ["I ___ up at seven.", "get|gets|getting|am get", "I → động từ nguyên mẫu."]]
}
]
};

export default level;
