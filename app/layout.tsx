import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollTop } from "@/components/layout/ScrollTop";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "FireHome — каміни, печі та професійний монтаж",
    template: "%s | FireHome",
  },
  description:
    "Інтернет-магазин камінів, печей, камінних топок і біокамінів. Допомога з підбором, доставка та професійний монтаж камінів і димохідних систем.",
};

export const viewport: Viewport = { themeColor: "#242424" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${inter.variable} ${montserrat.variable} h-full antialiased`}>
      <body suppressHydrationWarning className="flex min-h-full flex-col bg-warm-bg text-text-primary">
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
