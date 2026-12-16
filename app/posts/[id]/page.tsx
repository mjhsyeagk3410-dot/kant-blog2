import Link from "next/link";
import { notFound } from "next/navigation";
import LikeButton from "@/components/LikeButton";
import DeletePostForm from "@/components/DeletePostForm";
import { getPost } from "@/lib/posts";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params;

  const post = await getPost(Number(id));
  if (!post) notFound();

  return (
    <>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <LikeButton />
      <p>
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
      </p>
      <DeletePostForm id={post.id} />
    </>
  );
}
