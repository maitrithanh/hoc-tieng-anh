import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { optimizePackageImports: ["iconsax-react", "lucide-react"] },
  // Ảnh, font trong public/ mặc định max-age=0 nên mỗi lần vào lại đều phải hỏi máy chủ.
  // Tên tệp không có mã băm nên không dùng immutable; 7 ngày + stale-while-revalidate là đủ.
  async headers() {
    const assets = ["art", "atlas", "avatars", "badges", "brand", "courses", "cursors", "fonts", "icons", "ipa", "lessons", "mascot"];
    return [{
      source: `/:dir(${assets.join("|")})/:path*`,
      headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
    }];
  },
  async redirects() {
    return ["bai", "bai-thi", "cap-do", "lo-trinh", "ngu-phap", "tien-do", "tu-vung"].map((segment) => ({
      source: `/${segment}/:rest*`,
      destination: `/hoc/en/${segment}/:rest*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
