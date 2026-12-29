import Link from "next/link";
import {ArrowUpRight,BookOpen,FileText,LockKeyhole} from "lucide-react";
import {Badge,Card} from "../ui/primitives";
import styles from "../academy.module.css";
export default function Resources(){return <><div className={styles.pageHeading}><h1>자료실</h1><p>열정의시간의 마케팅 인사이트와 실무 자료를 한곳에서 만나보세요.</p></div><div className={styles.resourceGrid}>{[{title:"공개 칼럼",desc:"마케팅 인사이트와 실무 트렌드",href:"/time/blog",Icon:FileText},{title:"전자책",desc:"단계별 실무 가이드 · 출시 준비 중",href:"/time/academy/store",Icon:BookOpen}].map(({title,desc,href,Icon})=><Link key={title} href={href} className={styles.resourceLink}><Card className={styles.resourceCard}><span className={styles.quickIcon}><Icon size={28}/></span><h2>{title}</h2><p>{desc}</p><ArrowUpRight size={21}/></Card></Link>)}<Card className={styles.resourceCard}><span className={styles.quickIcon}><LockKeyhole size={28}/></span><Badge>준비 중</Badge><h2>회원 전용 자료</h2><p>회원 시스템 연동 후 공개됩니다.</p></Card></div></>;}
