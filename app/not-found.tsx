import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <section>
        <h1>Không tìm thấy trang</h1>
        <p><Link href="/">Về trang chủ</Link></p>
      </section>
    </div>
  );
}
