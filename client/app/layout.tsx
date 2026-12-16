import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import SiteEffects from "@/components/SiteEffects";
import "./globals.css";
import "./paper-icon.css";
import "./desktop.css";
import "./courses.css";
import "./skeleton.css";
import "./shadcn.css";
import "./mobile.css";
import "./entry-dialog.css";
import "./modal.css";
import "./app-feel.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin", "vietnamese"], variable: "--font-app", display: "swap" });

export const metadata: Metadata = {
  title: { default: "LênTrình – Học ngoại ngữ từng bước", template: "%s | LênTrình" },
  description: "Học tiếng Anh, tiếng Nhật và tiếng Hàn với bài học giải thích bằng tiếng Việt.",
  appleWebApp: { capable: true, title: "LênTrình", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#f2f5f1" }, { media: "(prefers-color-scheme: dark)", color: "#111c1a" }],
  interactiveWidget: "resizes-content",
};

// Chạy trước khi vẽ trang để không bị chớp sáng/tối.
const themeScript = `var t;try{t=localStorage.getItem("lentrinh-theme")}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={font.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
        <SiteEffects />
      </body>
    </html>
  );
}
