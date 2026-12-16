export type Post = {
  id: number;
  title: string;
  content: string;
};

const posts: Post[] = [
  { id: 1, title: "첫 번째 글", content: "Next.js 학습을 시작합니다." },
  { id: 2, title: "두 번째 글", content: "동적 라우팅을 배웠습니다." },
];

export async function getPosts() {
  return posts;
}

export async function getPost(id: number) {
  return posts.find((post) => post.id === id);
}
