import Link from "next/link";

export default function PostPage() {
  return (
    <>
      <h1>글 목록</h1>
      <ul>
        <li>
          <Link href="/posts/1">첫 번째 글</Link>
        </li>
        <li>
          <Link href="/posts/2">두 번째 글</Link>
        </li>
      </ul>
    </>
  );
}
