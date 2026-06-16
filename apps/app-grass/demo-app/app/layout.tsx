import type { Metadata } from "next";
import "./globals.css";
import { RoleProvider } from "@/components/RoleContext";

export const metadata: Metadata = {
  title: "问草大模型 1.0 · Demo",
  description: "国内首个草业垂类大模型 · 草育 / 草修 / 草易 / 草机 / 草碳 五大智能体矩阵 · 来源可查·过程可溯·结果可验",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen antialiased">
        <RoleProvider>{children}</RoleProvider>
      </body>
    </html>
  );
}
