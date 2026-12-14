import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import AchievementNotice from "@/components/AchievementNotice";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"], variable: "--font-app", display: "swap" });

export const metadata: Metadata = {
  title: { default: "LênTrình – Học tiếng Anh từ A1 đến C2", template: "%s | LênTrình" },
  description: "Lộ trình học tiếng Anh A1–C2: từ vựng, ngữ pháp, nghe, nói, đọc, viết và bài thi, giải thích bằng tiếng Việt.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

// Chạy trước khi vẽ trang để không bị chớp sáng/tối.
const themeScript = `var t;try{t=localStorage.getItem("lentrinh-theme")}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <AchievementNotice />
      </body>
    </html>
  );
}
