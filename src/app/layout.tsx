import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "부산광역시 교통정보서비스센터",
  description: "실시간 교통정보와 첨단 ITS 기술을 지원합니다",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
