"use server";

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();

  console.log(title, content);
  return "서버 전송 완료 (아직 DB 저장 전";
}
