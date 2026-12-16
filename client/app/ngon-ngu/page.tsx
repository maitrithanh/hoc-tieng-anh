import DetailsIcon from "@/components/DetailsIcon";
import AtlasCatalog from "@/components/AtlasCatalog";
import Brand from "@/components/Brand";
import LandingFooter from "@/components/LandingFooter";
import ReviewMarquee from "@/components/ReviewMarquee";
import { AtlasHero, LanguageCard } from "@/components/LanguageAtlas";
import { listLanguages } from "@/lib/course-page";
import { REVIEWS } from "@/lib/reviews";
import "../atlas.css";

const FAQ = [
  ["Tôi mất gốc thì bắt đầu từ đâu?", "Bắt đầu từ bài đầu tiên của cấp A1 trong lộ trình, mỗi ngày một bài là đủ. Nếu đã biết một ít, hãy làm bài thi xếp lớp để biết nên vào từ cấp nào."],
  ["Có cần tạo tài khoản không?", "Bài học đầu tiên của mỗi khóa được học thử, không cần đăng nhập. Từ bài thứ hai, cùng với phần từ vựng và luyện IPA, bạn cần đăng nhập bằng tài khoản."],
  ["Tiến độ được lưu ở đâu?", "Khi đã đăng nhập, tiến độ, điểm bài thi, từ đã thuộc và chuỗi ngày học được lưu trên máy chủ theo tài khoản, nên đổi máy hay xoá dữ liệu trình duyệt vẫn không mất. Khi chưa đăng nhập, tiến độ chỉ nằm trong trình duyệt trên máy bạn."],
  ["Tôi học được nhiều ngôn ngữ cùng lúc không?", "Được. Mỗi ngôn ngữ có tiến độ riêng được lưu vào tài khoản, và bạn chuyển qua lại ở menu Tài khoản bằng nút Học thêm ngôn ngữ."],
  ["Luyện nói cần gì?", "Micro và trình duyệt hỗ trợ nhận giọng nói, ví dụ Chrome hoặc Edge. Phần nghe phát âm dùng giọng đọc có sẵn của trình duyệt."],
] as const;

export default async function ChooseLanguage() {
  const languages = await listLanguages();
  return (
    <div className="language-landing">
      <header className="atlas-wrap atlas-header"><Brand entrance /></header>
      <main className="atlas-wrap atlas-main">
        <AtlasHero />
        <AtlasCatalog>
          {languages.map(({ language, disabled }, index) => (
            <LanguageCard key={language.code} language={language} index={index} disabled={disabled} />
          ))}
        </AtlasCatalog>
        <ReviewMarquee reviews={REVIEWS} />
        <div className="atlas-support">
          <section className="atlas-faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Câu hỏi thường gặp</h2>
            {FAQ.map(([question, answer]) => (
              <details key={question} name="faq">
                <summary>{question}<DetailsIcon rotate={45} /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
