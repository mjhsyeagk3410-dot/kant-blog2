"use client";

import { useActionState } from "react";

type PostFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
};

export default function PostForm({ action }: PostFormProps) {
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction}>
      <label>
        제목
        <input name="title" required />
      </label>
      <label>
        내용
        <textarea name="content" required />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "처리 중..." : "저장"}
      </button>
      <p role="status">{state}</p>
    </form>
  );
}
