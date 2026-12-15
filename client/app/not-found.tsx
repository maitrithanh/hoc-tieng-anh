import Link from "next/link";
import Mascot from "@/components/Mascot";

export default function NotFound() {
  return (
    <main className="wrap">
      <section className="page-heading">
        <div>
          <h1>Không tìm thấy trang</h1>
          <p><Link href="/">Về trang chủ</Link></p>
        </div>
        <Mascot pose="journey" variant="brand" />
      </section>
    </main>
  );
}
