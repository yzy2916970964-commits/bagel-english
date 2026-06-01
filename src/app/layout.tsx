import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bagel English - AI口语练习",
  description: "跟比格犬Bagel一起练雅思口语！",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="w-full max-w-[430px] min-h-screen md:min-h-[932px] md:rounded-[40px] md:shadow-2xl md:border-4 md:border-gray-700 overflow-hidden relative bg-gradient-to-b from-[#1a1a2e] to-[#0f3460]">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
