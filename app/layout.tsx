import type { Metadata, Viewport } from "next";
import { Manrope, Tenor_Sans } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollTop } from "@/components/layout/ScrollTop";
import { DEFAULT_THEME, THEME_COLORS, themeScript } from "@/lib/theme";
import "./globals.css";

/** Текст, кнопки, форми */
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });
/** Заголовки, логотип, великі ціни й цифри */
const tenorSans = Tenor_Sans({ weight: "400", subsets: ["latin", "cyrillic"], variable: "--font-tenor-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "FireHome — каміни, печі та професійний монтаж",
    template: "%s | FireHome",
  },
  description:
    "Інтернет-магазин камінів, печей, камінних топок і біокамінів. Допомога з підбором, доставка та професійний монтаж камінів і димохідних систем.",
};

export const viewport: Viewport = { themeColor: THEME_COLORS[DEFAULT_THEME] };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior: Next вимикає плавну прокрутку на час переходу. Без цього нова сторінка їде вниз, а не відкривається згори
    <html lang="uk" data-scroll-behavior="smooth" data-theme={DEFAULT_THEME} suppressHydrationWarning className={`${manrope.variable} ${tenorSans.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-night text-snow">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <CartProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ScrollTop />
        </CartProvider>
      </body>
    </html>
  );
}
