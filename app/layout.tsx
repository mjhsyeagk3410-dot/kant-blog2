import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KANT Blog2",
  description: "Next.js 블로그 실습",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
