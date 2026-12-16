import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Supabase 회원 관리",
  description: "1일과제 회원가입, 목록, 수정, 삭제",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
