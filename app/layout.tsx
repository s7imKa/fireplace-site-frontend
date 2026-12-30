import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { getProducts } from "@/lib/products";
import { ProductsProvider } from "@/lib/products-context";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollTop } from "@/components/layout/ScrollTop";
import { DEFAULT_THEME, THEME_COLORS, themeScript } from "@/lib/theme";
import "./globals.css";

const onest = Onest({ subsets: ["latin", "cyrillic"], variable: "--font-onest", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "FireHome — каміни, печі та професійний монтаж",
    template: "%s | FireHome",
  },
  description:
    "Інтернет-магазин камінів, печей, камінних топок і біокамінів. Допомога з підбором, доставка та професійний монтаж камінів і димохідних систем.",
};

export const viewport: Viewport = { themeColor: THEME_COLORS[DEFAULT_THEME] };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const products = await getProducts();

  return (
    // data-scroll-behavior: Next вимикає плавну прокрутку на час переходу. Без цього нова сторінка їде вниз, а не відкривається згори
    <html lang="uk" data-scroll-behavior="smooth" data-theme={DEFAULT_THEME} suppressHydrationWarning className={`${onest.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-night text-snow">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ProductsProvider products={products}>
        <CartProvider>
          <SiteChrome>
            <Header />
          </SiteChrome>
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteChrome>
            <Footer />
            <ScrollTop />
          </SiteChrome>
        </CartProvider>
        </ProductsProvider>
      </body>
    </html>
  );
}
