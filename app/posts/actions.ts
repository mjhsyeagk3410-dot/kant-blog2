"use server";

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();

  if (!title || !content) {
    return "제목과 내용을 입력하세요.";
  }

  console.log(title, content);
  return "서버 검증 성공! (아직 DB 저장 전)";
}
