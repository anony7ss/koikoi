import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { brand } from "@/config/brand";
import { CartProvider } from "@/providers/cart-provider";
import { LocaleProvider } from "@/providers/locale-provider";
import { TransitionProvider } from "@/providers/transition-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import { Preloader } from "@/components/preloader";
import { HashiCursor } from "@/components/cursor";
import ThemeColor from "@/components/theme-color";
import { Navbar } from "@/components/nav";
import { CartDrawer } from "@/components/cart-drawer";
import { Footer } from "@/components/footer";
import "./globals.css";

const display = localFont({
  src: "../fonts/chango-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: [
    { path: "../fonts/dm-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/dm-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/dm-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${brand.name} — ${brand.tagline}`, template: `%s | ${brand.name}` },
  description: brand.description,
  applicationName: brand.name,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#11100E",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-motion="full" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <ThemeColor />
        <HashiCursor />
        <LocaleProvider>
          <CartProvider>
            <TransitionProvider>
              <SmoothScroll>
                <Navbar />
                <main id="main" tabIndex={-1}>{children}</main>
                <Footer />
              </SmoothScroll>
              <CartDrawer />
              <Preloader />
            </TransitionProvider>
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
