"use client";

// F2 회원가입

import { useActionState } from "react";
import Link from "next/link";
import { createMember, SignupFormState } from "./actions";

const initialState: SignupFormState = {};

export default function NewMemberPage() {
  const [state, formAction, pending] = useActionState(
    createMember,
    initialState,
  );

  return (
    <main>
      <header>
        <h1>회원가입</h1>
        <Link href="/members">회원 목록으로</Link>
      </header>

      <form action={formAction}>
        <div>
          <label htmlFor="email">이메일</label>
          <input id="email" name="email" type="email" required />
        </div>
        <div>
          <label htmlFor="name">이름</label>
          <input id="name" name="name" type="text" required />
        </div>
        <div>
          <label htmlFor="password">비밀번호</label>
          <input id="password" name="password" type="password" required />
        </div>
        <div>
          <label htmlFor="passwordConfirm">비밀번호 확인</label>
          <input
            id="papsswordConfirm"
            name="passwordConfirm"
            type="password"
            required
          />
        </div>

        {state.error && <p>{state.error}</p>}

        <button type="submit" disabled={pending}>
          {pending ? "가입 중..." : "가입하기"}
        </button>
      </form>
    </main>
  );
}
