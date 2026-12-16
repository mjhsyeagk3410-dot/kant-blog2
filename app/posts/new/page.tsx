import PostForm from "@/components/PostForm";
import { createPost } from "../actions";

export default function NewPostPage() {
  return (
    <>
      <h1>글 작성</h1>
      <PostForm action={createPost} />
    </>
  );
}
