import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Halit Erdoğan Duman | Grafik Tasarım, Teknoloji ve Otomasyon",
  description:
    "Halit Erdoğan Duman — Grafik tasarım, dijital üretim, teknoloji ve yapay zekâ destekli iş süreçleri otomasyonu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={geist.className}>
        {children}
      </body>
    </html>
  );
}