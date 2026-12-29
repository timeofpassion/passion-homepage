import type { Metadata } from "next";
import Link from "next/link";
import styles from "./academy.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "PASSION ACADEMY",
  description: "열정의시간의 마케팅 실무 교육과 자료실",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.timeofpassion.com/time/academy" },
};
export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return <div className={styles.shell}>
    <header className={styles.header}><Link href="/time/academy" className={styles.brand}>PASSION<span> ACADEMY</span></Link>
      <nav aria-label="아카데미 메뉴"><Link href="/time/academy/resources">자료실</Link><Link href="/time/academy/store">전자책</Link><Link href="/time/academy/mypage">내 서재</Link><Link href="/time/academy/auth">로그인</Link></nav>
    </header>
    <div className={styles.notice}>교육 자료 공개 준비 중 · 전자책 판매 및 회원가입은 아직 시작하지 않았습니다.</div>
    <main className={styles.main}>{children}</main>
    <footer className={styles.footer}><Link href="/time">열정의시간</Link><span>교육 서비스 제공: 열정의시간</span><Link href="/time/blog">마케팅 인사이트</Link></footer>
  </div>;
}
