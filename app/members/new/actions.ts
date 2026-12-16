"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { pool } from "@/lib/db";

export type SignupFormState = {
  error?: string;
};

export async function createMember(
  _prevState: SignupFormState,
  formData: FormData,
): Promise<SignupFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "");

  if (!email || !name || !password || !passwordConfirm) {
    return {
      error: "이메일, 이름, 비밀번호, 비밀번호 확인을 모두 입력해 주세요.",
    };
  }

  if (password !== passwordConfirm) {
    return { error: "비밀번호와 비밀번호 확인이 일치하지 않습니다." };
  }

  try {
    await pool.query(
      `INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)`,
      [email, name, password],
    );
  } catch (error: unknown) {
    const pgCode =
      typeof error === "object" && error !== null && "code" in error
        ? String((error as { code?: unknown }).code)
        : "";
    if (pgCode === "23505") {
      return { error: "이미 가입된 이메일입니다." };
    }
    return { error: "회원가입 처리 중 오류가 발생했습니다." };
  }
  revalidatePath("/members");
  redirect("/members");
}
