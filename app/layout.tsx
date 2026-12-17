import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: process.env.BLOG_NAME || "KANT Blog2",
  description: "Next.js로 만드는 첫 블로그",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>
        <nav>
          {/* TODO: 회원 링크 추가 */}
          <Link href="/">홈</Link>
          {" / "}
          <Link href="/posts">글 목록</Link>
          {" / "}
          <Link href="/posts/new">글 작성</Link>
          {" / "}
          <Link href="/about">소개</Link>
          {" / "}
          <Link href="/members">회원목록</Link>
          {" / "}
          <Link href="/members/new">회원가입</Link>
        </nav>
        <main>{children}</main>
      </body>
    </html>
  );
}
