import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { CurrencyProvider } from "@/lib/currency/currencyContext";
import { CartProvider } from "@/lib/cart/cartContext";
import { WishlistProvider } from "@/lib/wishlist/wishlistContext";
import { AuthProvider } from "@/lib/auth/authContext";
import CartDrawer from "@/components/cart/CartDrawer";

const playfair = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CRAFTTECH GLOBAL | Contemporary Heritage & Technology Solutions",
  description:
    "Rooted in India. Designed for the World. CraftTech Global unites luxury handmade rugs, carpets, and handicrafts with enterprise website, Shopify, custom software, and AI solutions.",
  keywords: [
    "handmade carpets",
    "Persian rugs",
    "Indian handicrafts",
    "luxury home decor",
    "brass sculptures",
    "artisanal textiles",
    "CRAFTTECH GLOBAL",
  ],
  authors: [{ name: "CRAFTTECH GLOBAL" }],
  icons: {
    icon: "/images/brand/favicon.png",
    apple: "/images/brand/favicon.png",
  },
  openGraph: {
    title: "CRAFTTECH GLOBAL | Luxury Handicrafts & Home Decor",
    description: "Bringing Traditional Craftsmanship to Modern Living.",
    url: "https://crafttechglobal.com",
    siteName: "CRAFTTECH GLOBAL",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#F8F6EE] text-[#1A1A1A] antialiased selection:bg-[#7A0F2E] selection:text-white min-h-screen flex flex-col">
        <AuthProvider>
          <CurrencyProvider>
            <WishlistProvider>
              <CartProvider>
                {children}
                <CartDrawer />
              </CartProvider>
            </WishlistProvider>
          </CurrencyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

