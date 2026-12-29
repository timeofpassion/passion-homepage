import Link from "next/link";
import styles from "../academy.module.css";
export default function Resources(){return <><h1 className={styles.title}>자료실</h1><div className={styles.grid}><Link href="/time/blog" className={styles.card}><h2>공개 칼럼</h2><p>열정의시간 마케팅 인사이트를 읽어보세요.</p></Link><div className={styles.card}><h2>회원 전용 자료</h2><p>회원 시스템 연동 이후 공개 예정.</p></div><Link href="/time/academy/store" className={styles.card}><h2>유료 전자책</h2><p>검수 중인 실무 전자책 9종.</p></Link></div></>;}
