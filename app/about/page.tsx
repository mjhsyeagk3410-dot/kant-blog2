import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <h1>블로그 소개</h1>
      <Image
        src="/images/profile.png"
        alt="개발자 프로필 사진"
        width={160}
        height={160}
        loading="eager"
        style={{ objectFit: "cover", borderRadius: "50%" }}
      />
      <p>Next.js 입문 실습 프로젝트입니다.</p>
    </>
  );
}
