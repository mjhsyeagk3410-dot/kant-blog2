import { connection } from "next/server";
import { pool } from "@/lib/db";
import type { Post } from "@/lib/types";

const MAX_INTEGER = 2147483647;

export function isValidPostId(id: number): boolean {
  return Number.isInteger(id) && id >= 1 && id <= MAX_INTEGER;
}

export async function getPosts(): Promise<Post[]> {
  await connection();
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts ORDER BY id DESC",
  );
  return result.rows;
}

export async function getPost(id: number): Promise<Post | undefined> {
  if (!isValidPostId(id)) return undefined;
  await connection();
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts WHERE id = $1",
    [id],
  );
  return result.rows[0];
}
