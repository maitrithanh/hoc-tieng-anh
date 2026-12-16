import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LênTrình",
    short_name: "LênTrình",
    description: "Học ngoại ngữ từng bước",
    start_url: "/",
    display: "standalone",
    background_color: "#f2f5f1",
    theme_color: "#0f766e",
    // ponytail: icon gốc chỉ 96px; thêm bản 192/512 để cài được như app trên Chrome.
    icons: [{ src: "/icon.png", sizes: "96x96", type: "image/png" }],
  };
}
