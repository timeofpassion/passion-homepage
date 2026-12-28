import Link from "next/link";
import styles from "../academy.module.css";
export default function Checkout(){return <><h1 className={styles.title}>전자책 구매</h1><div className={styles.panel}><p>신규 PG 계약 및 승인, 판매 약관과 상품 검수 완료 후 결제가 열립니다. 현재 결제는 진행되지 않습니다.</p><Link href="/time/academy/store" className={styles.secondary}>전자책 목록</Link></div></>;}
