import type { Word } from "@/lib/types";
import SayButton from "./SayButton";

export default function VocabTable({ words }: { words: Word[] }) {
  return (
    <div className="card table">
      <table>
        <tbody>
          {words.map((w) => (
            <tr key={w.word}>
              <td><SayButton text={w.word} /></td>
              <td><b>{w.word}</b><div className="ipa">{w.ipa}</div></td>
              <td>{w.vi}<div className="ipa">{w.ex}</div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
