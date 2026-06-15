import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Amazon ReLife - Sustainable Returns, Smarter Reuse",
  description:
    "Amazon ReLife disrupts the traditional return process using AI to verify, match, and directly transfer returned products to nearby buyers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#eaeded] min-h-screen`}>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
