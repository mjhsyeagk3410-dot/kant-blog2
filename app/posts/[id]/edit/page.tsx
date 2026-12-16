import { notFound } from "next/navigation";
import { getPost } from "@/lib/posts";
import PostForm from "@/components/PostForm";
import { updatePost } from "@/app/posts/actions";

export default async function EditPostPage({
  params,
}: PageProps<"/posts/[id]/edit">) {
  const { id } = await params;
  const post = await getPost(Number(id));
  if (!post) notFound();

  return (
    <>
      <h1>글 수정</h1>
      <PostForm action={updatePost} post={post} />
    </>
  );
}
