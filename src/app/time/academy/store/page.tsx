import type { Metadata } from "next";
import BookGrid from "../BookGrid";
import styles from "../academy.module.css";
export const metadata: Metadata = {title:"전자책",robots:{index:false,follow:false}};
export default function Store() {return <><h1 className={styles.title}>전자책 자료실</h1><p className={styles.muted}>검수 및 가격 확정 전입니다. 결제는 아직 지원하지 않습니다.</p><BookGrid/></>;}
