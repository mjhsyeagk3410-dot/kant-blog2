// isValidMemberID, getMembers, getMember

import { connection } from "next/server";
import { pool } from "@/lib/db";

// 회원 데이터의 형태(비밀번호는 화면으로 보내지 않으므로 넣지 않습니다.)
export type Member = {
  id: number;
  email: string;
  name: string;
  created_at: Date;
};

//  조회함수
// 10장의 lib/posts.ts와 같은 구조로 isValidMemberID(), getMembers(), getMember(id)를 만듦
// SELECT할 컬럼은 id, email, name, created_at
// 조회전 await connection() 호출하는것도 같음.

const MAX_INTEGER = 2147483647;

export function isValidMemberID(id: number): boolean {
  return Number.isInteger(id) && id >= 1 && id <= MAX_INTEGER;
}

export async function getMembers(): Promise<Member[]> {
  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members ORDER BY id DESC",
  );
  return result.rows;
}

export async function getMember(id: number): Promise<Member | undefined> {
  if (!isValidMemberID(id)) return undefined;

  await connection();
  const result = await pool.query<Member>(
    "SELECT id, email, name, created_at FROM public.members WHERE id = $1",
    [id],
  );
  return result.rows[0];
}
