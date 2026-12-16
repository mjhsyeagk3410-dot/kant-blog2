import { getPosts } from "@/lib/posts";
import Link from "next/link";

export default async function PostPage() {
  const posts = await getPosts();
  return (
    <>
      <h1>글 목록</h1>
      {posts.length === 0 && <p>게시글이 없습니다.</p>}
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/posts/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
