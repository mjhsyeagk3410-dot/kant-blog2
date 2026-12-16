// 가입, 수정 공통 폼
// 폼 컴포넌트
// 11장 PostForm처럼 action과 선택적인 member prop를 받음.
// 비밀번호 입력란은 가입때만 보여줌
// Member타입은 @/lib/types에서 import type으로 가져옴
{
  !member && (
    <>
      <label>
        비밀번호
        <input type="password" name="password" required />
      </label>
      <label>
        비밀번호 확인
        <input type="password" name="passwordconfirm" required />
      </label>
    </>
  );
}
