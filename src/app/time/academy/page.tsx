import Link from "next/link";
import BookGrid from "./BookGrid";
import styles from "./academy.module.css";

export default function Academy() {
  return <><section className={styles.hero}><div className={styles.eyebrow}>PASSION ACADEMY</div>
    <h1>마케팅을 배우고,<br/>직접 실행하는 사람들.</h1>
    <p>열정의시간이 현장에서 쌓은 병원·국내외 마케팅 노하우를 칼럼, 실무 자료와 전자책으로 정리합니다.</p>
    <div className={styles.actions}><Link className={styles.button} href="/time/academy/resources">무료 자료 둘러보기</Link><Link className={styles.secondary} href="/time/academy/store">전자책 둘러보기</Link></div>
  </section><h2 className={styles.title}>실무 전자책</h2><p className={styles.muted}>기존 전자책 9종을 준비 중입니다.</p><BookGrid limit={3}/><Link className={styles.secondary} href="/time/academy/store">전체 9종 보기</Link>
  <section className={styles.panel}><h2>마케팅 상담</h2><p>기본 상담 무료 · 맞춤 전략안 유료 (범위와 비용은 별도 협의).</p><Link className={styles.secondary} href="/time/quote">상담 문의</Link></section></>;
}
