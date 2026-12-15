import Brand from "@/components/Brand";
import { AtlasHero, LanguageCard } from "@/components/LanguageAtlas";
import { LANGUAGES } from "@/lib/languages";
import "./atlas.css";

export default function ChooseLanguage() {
  return (
    <div className="language-landing">
      <header className="atlas-wrap atlas-header"><Brand /></header>
      <main className="atlas-wrap atlas-main">
        <AtlasHero />
        <section className="atlas-catalog" id="chon-ngon-ngu" aria-labelledby="atlas-catalog-title">
          <h2 id="atlas-catalog-title">Chọn ngôn ngữ</h2>
          <ul className="atlas-grid" role="list">
            {LANGUAGES.map((language, index) => (
              <LanguageCard key={language.code} language={language} index={index} />
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
