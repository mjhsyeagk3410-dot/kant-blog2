"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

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
