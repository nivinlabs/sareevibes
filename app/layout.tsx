import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter, Noto_Serif_Tamil } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

// Downloaded at build time and served from our own domain.
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const tamil = Noto_Serif_Tamil({
  subsets: ["tamil"],
  weight: "400",
  variable: "--font-tamil",
});

export const metadata: Metadata = {
  title: "SareeVibes — Sarees for Every Day, Every Celebration",
  description:
    "Cotton sarees with woven gold borders: elephants, peacocks and temple peaks on soft cotton.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${tamil.variable}`}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
