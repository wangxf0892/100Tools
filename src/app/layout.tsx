import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";
import Navbar from "@/components/Navbar";
import TopUpModal from "@/components/TopUpModal";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://100tools.wangdadi.xyz"),
  title: {
    default: "Wang's AI Toolbox — 100Tools",
    template: "%s · Wang's AI Toolbox",
  },
  description:
    "出海 AI 垂直工具箱：文案改写、SEO 优化、图片生成、数据分析 — 一个积分体系解锁全部 AI 工具。",
  openGraph: {
    title: "Wang's AI Toolbox",
    description: "一个积分体系解锁全部 AI 工具",
    type: "website",
    url: "https://100tools.wangdadi.xyz",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
        <UserProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <TopUpModal />
        </UserProvider>
      </body>
    </html>
  );
}
