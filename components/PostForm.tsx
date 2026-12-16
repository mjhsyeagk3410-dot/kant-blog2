"use client";

import { useActionState } from "react";
import type { Post } from "@/lib/types";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  post?: Post;
};

export default function PostForm({ action, post }: PostFormProps) {
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction}>
      {post && <input type="hidden" name="id" value={post.id} />}
      <label>
        제목
        <input name="title" defaultValue={post?.title} required />
      </label>
      <label>
        내용
        <textarea name="content" defaultValue={post?.content} required />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "처리 중..." : "저장"}
      </button>
      <p role="status">{state}</p>
    </form>
  );
}
