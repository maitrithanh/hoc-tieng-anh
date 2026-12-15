import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return ["bai", "bai-thi", "cap-do", "lo-trinh", "ngu-phap", "tien-do", "tu-vung"].map((segment) => ({
      source: `/${segment}/:rest*`,
      destination: `/hoc/en/${segment}/:rest*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
