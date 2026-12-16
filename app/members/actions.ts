// createMember, updateMember, deleteMember

// 서버 함수
// 11장의 actions.ts와 같은 형태.
// 이메일 중복은 미리 SELECT로 찾지 않고 INSERT, UPDATE에서 발생한 오류 코드로 판단.
// UPDATE에서 발생한 오류 코드로 판단.
// PostgreSQL은 UNIQUE 제약 조건을 어기면 23505 오류 코드를 돌려줌
function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}

try {
} catch (error) {
  if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
  console.error(error);
  return "회원가입에 실패했습니다.";
}
