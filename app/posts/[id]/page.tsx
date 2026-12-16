import LikeButton from "@/components/LikeButton";

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params;
  return (
    <>
      <h1>게시글 번호: {id}</h1>
      <LikeButton />
    </>
  );
}
