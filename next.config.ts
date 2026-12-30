import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // 90 — для великих темних фото: на 75 у тінях видно смуги
  images: { qualities: [75, 90] },
  // Фото, завантажені через адмінку, віддає бекенд; для сайту це локальні шляхи /uploads/<id>
  rewrites: async () => [{ source: "/uploads/:id", destination: `${process.env.NEXT_PUBLIC_API_URL}/uploads/:id` }],
};

export default nextConfig;
