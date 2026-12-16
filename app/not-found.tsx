import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>페이지를 찾을 수 없습니다.</h1>
      <Link href="/posts">글 목록으로 돌아가기</Link>
    </>
  );
}
