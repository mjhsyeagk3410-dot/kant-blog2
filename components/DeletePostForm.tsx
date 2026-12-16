"use client";

import { useActionState } from "react";
import { deletePost } from "@/app/posts/actions";

export default function DeletePostForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deletePost, "");

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending}>
        {pending ? "삭제 중..." : "삭제"}
      </button>
      <p role="status">{state}</p>
    </form>
  );
}
