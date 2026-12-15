import Link from "next/link";
import { ArrowLeft } from "iconsax-react";
import type { ReactNode } from "react";
import Brand from "@/components/Brand";
import LandingFooter from "@/components/LandingFooter";
import "@/app/atlas.css";

export default function InfoPage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="language-landing">
      <header className="atlas-wrap atlas-header info-header">
        <Brand />
        <Link href="/ngon-ngu" className="info-back"><ArrowLeft aria-hidden="true" size={18} color="currentColor" />Trở lại</Link>
      </header>
      <main className="atlas-wrap atlas-main">
        <article className="info-page">
          <h1>{title}</h1>
          <p className="info-lead">{lead}</p>
          {children}
          <p className="info-note">Nội dung này là bản mô tả bằng ngôn ngữ thường về cách ứng dụng hoạt động hiện tại, không phải văn bản pháp lý. Cập nhật lần cuối: 15/12/2026.</p>
        </article>
      </main>
      <LandingFooter />
    </div>
  );
}
