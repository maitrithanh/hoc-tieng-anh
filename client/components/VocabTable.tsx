import Link from "next/link";
import PaperIcon from "@/components/PaperIcon";
import { coursePath } from "@/lib/languages";
import type { Word } from "@/lib/types";
import SayButton from "./SayButton";

export default function VocabTable({ words, locale, bare }: { words: Word[]; locale: string; bare?: boolean }) {
  return (
    <div className={bare ? "table vocab-bare" : "card table"}>
      {!bare && locale === "en-US" && <Link className="btn ghost" href={coursePath("en", "/ipa")}>Luyện IPA <PaperIcon name="arrow-right" /></Link>}
      <table>
        <tbody>
          {words.map((w) => (
            <tr key={w.word}>
              <td><SayButton text={w.word} voiceLocale={locale === "en-US" ? "en-GB" : undefined} /></td>
              <td><b lang={locale}>{w.word}</b><div className="ipa">{w.ipa}</div></td>
              <td>{w.vi}<div className="ipa" lang={locale}>{w.ex}</div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
