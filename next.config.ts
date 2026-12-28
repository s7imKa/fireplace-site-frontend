import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // 90 — для великих темних фото: на 75 у тінях видно смуги
  images: { qualities: [75, 90] },
};

export default nextConfig;
