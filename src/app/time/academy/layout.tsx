import type {Metadata} from "next";
import Link from "next/link";
import Navigation from "./ui/Navigation";
import styles from "./academy.module.css";

export const dynamic="force-dynamic";
export const metadata:Metadata={title:"PASSION ACADEMY",description:"열정의시간의 마케팅 실무 교육과 자료실",robots:{index:false,follow:false},alternates:{canonical:"https://www.timeofpassion.com/time/academy"}};
export default function AcademyLayout({children}:{children:React.ReactNode}) {
 return <div className={styles.shell}><Navigation/><main className={styles.main}>{children}</main><footer className={styles.footer}><div className={styles.footerInner}><div><strong>열정의시간 · PASSION ACADEMY</strong><p>교육 서비스 제공: 열정의시간</p></div><div className={styles.footerLinks}><Link href="/time">회사 소개</Link><Link href="/time/blog">인사이트</Link><Link href="/time/quote">문의하기</Link></div></div></footer></div>;
}
