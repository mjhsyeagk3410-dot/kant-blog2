// F1 회원 목록

import Link from "next/link";
import { getMembers } from "@/lib/members";

export default async function MembersPage() {
  const members = await getMembers();

  return (
    <main>
      <header>
        <h1>회원 목록</h1>
        <Link href="/members/new">회원가입</Link>
      </header>

      {members.length === 0 ? (
        <p>가입한 회원이 없습니다.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>번호</th>
              <th>이메일</th>
              <th>이름</th>
              <th>가입일</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.id}</td>
                <td>{member.email}</td>
                <td>{member.name}</td>
                <td>{String(member.created_at).slice(0, 10)}</td>
                <td>
                  <Link href={`/members/${member.id}/edit`}>수정</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
