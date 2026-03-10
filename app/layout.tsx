import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "사단법인 더나일 | The Nile",
  description:
    "사단법인 더나일은 지역사회와 함께 지속 가능한 변화를 만들어가는 비영리 공익법인입니다.",
  keywords: "사단법인, 더나일, 비영리, 공익, 사회공헌, 지역사회",
  openGraph: {
    title: "사단법인 더나일 | The Nile",
    description:
      "지역사회와 함께 지속 가능한 변화를 만들어가는 비영리 공익법인",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-white">{children}</body>
    </html>
  );
}