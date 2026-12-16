"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isValidPostId } from "@/lib/posts";

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  if (!title || !content) {
    return "제목과 내용을 입력하세요.";
  }

  try {
    await pool.query(
      "INSERT INTO public.posts (title, content) VALUES ($1, $2)",
      [title, content],
    );
  } catch (error) {
    console.error(error);
    return "글 저장에 실패했습니다.";
  }
  revalidatePath("/posts");
  redirect("/posts");
}

export async function updatePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  if (!isValidPostId(id)) {
    return "잘못된 글 번호입니다.";
  }
  if (!title || !content) {
    return "제목과 내용을 입력하세요.";
  }
  try {
    const result = await pool.query(
      "UPDATE public.posts SET title = $1, content = $2 WHERE id = $3",
      [title, content, id],
    );
    if (result.rowCount === 0) return "수정할 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "글 수정에 실패했습니다.";
  }
  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
  redirect(`/posts/${id}`);
}

export async function deletePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  if (!isValidPostId(id)) {
    return "잘못된 글 번호입니다.";
  }
  try {
    const result = await pool.query("DELETE FROM public.posts WHERE id = $1", [
      id,
    ]);
    if (result.rowCount === 0) return "삭제할 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "글 삭제에 실패했습니다.";
  }
  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
  redirect("/posts");
}
