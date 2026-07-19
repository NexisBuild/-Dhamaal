import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Bagel_Fat_One, Space_Grotesk } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import { WishlistProvider } from "@/components/WishlistProvider";
import Marquee from "@/components/Marquee";

const bagel = Bagel_Fat_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const grotesk = Space_Grotesk({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DHAMAAL — Loud clothing for loud kids | Pakistani Streetwear",
  description:
    "DHAMAAL is a Pakistani Gen Z streetwear brand. Bold graphic tees, funky jeans, and unapologetic energy — made in Karachi, shipped worldwide.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bagel.variable} ${grotesk.variable}`}>
      <body className="min-h-screen bg-[#fff8ec] text-[#0a0a0a] antialiased">
        <CartProvider>
          <WishlistProvider>
            <Marquee />
            <Nav />
            <main>{children}</main>
            <Footer />
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
