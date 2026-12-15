import AtlasCatalog from "@/components/AtlasCatalog";
import Brand from "@/components/Brand";
import LandingFeedback from "@/components/LandingFeedback";
import { AtlasHero, LanguageCard } from "@/components/LanguageAtlas";
import { LANGUAGES } from "@/lib/languages";
import "./atlas.css";

const FAQ = [
  ["Tôi mất gốc thì bắt đầu từ đâu?", "Bắt đầu từ bài đầu tiên trong lộ trình. Mỗi ngày một bài là đủ."],
  ["Tiến độ được lưu ở đâu?", "Trong trình duyệt trên máy bạn. Xoá dữ liệu trình duyệt hoặc đổi máy thì tiến độ không đi theo."],
  ["Luyện nói cần gì?", "Micro và trình duyệt hỗ trợ nhận giọng nói, ví dụ Chrome hoặc Edge."],
] as const;

export default function ChooseLanguage() {
  return (
    <div className="language-landing">
      <header className="atlas-wrap atlas-header"><Brand /></header>
      <main className="atlas-wrap atlas-main">
        <AtlasHero />
        <AtlasCatalog>
          {LANGUAGES.map((language, index) => (
            <LanguageCard key={language.code} language={language} index={index} />
          ))}
        </AtlasCatalog>
        <div className="atlas-support">
          <section className="atlas-faq" aria-labelledby="faq-title">
            <h2 id="faq-title">Câu hỏi thường gặp</h2>
            {FAQ.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}<span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
          <LandingFeedback />
        </div>
      </main>
    </div>
  );
}
