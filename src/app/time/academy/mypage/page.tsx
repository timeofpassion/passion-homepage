import Link from "next/link";
import styles from "../academy.module.css";
export default function Library(){return <><h1 className={styles.title}>내 서재</h1><div className={styles.panel}><p>회원 인증과 구매 권한이 연동되면 구매한 자료가 표시됩니다. 현재 결제 및 다운로드가 잠겨 있습니다.</p><Link href="/time/academy/auth" className={styles.secondary}>회원 연동 상태</Link></div></>;}
