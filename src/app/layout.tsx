import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "F1 2026 Calendar | Formula 1 Race Schedule",
  description:
    "Complete 2026 Formula 1 World Championship calendar with all 24 Grand Prix races, sprint weekends, and pre-season testing dates.",
  keywords: [
    "F1",
    "Formula 1",
    "2026",
    "calendar",
    "race schedule",
    "Grand Prix",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black`}
      >
        <Header />
        <main>{children}</main>
        <footer className="border-t border-gray-800 bg-black py-8 text-center text-sm text-gray-500">
          <p>2026 Formula 1 World Championship</p>
          <p className="mt-2">
            Data sourced from{" "}
            <a
              href="https://www.formula1.com"
              className="text-red-500 hover:text-red-400"
              target="_blank"
              rel="noopener noreferrer"
            >
              formula1.com
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
