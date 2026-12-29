import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, FileText, MessageSquare, Play, Sparkles } from "lucide-react";
import BookGrid from "./BookGrid";
import {Button,Card} from "./ui/primitives";
import styles from "./academy.module.css";

export default function Academy() {
 return <><section className={styles.hero}><div className={styles.heroCopy}><div className={styles.heroTag}><span/> 열정의시간의 실무 교육</div><h1>마케팅의 발견,<br/>실행의 <em>시작.</em></h1><p>현장에서 검증하며 쌓아온 마케팅 노하우.<br/>원장님과 실무자를 위한 인사이트와 전자책을 만나보세요.</p><div className={styles.actions}><Button asChild size="lg"><Link href="/time/academy/store">전자책 둘러보기 <ArrowRight size={18}/></Link></Button><Button asChild variant="outline" size="lg"><Link href="/time/academy/resources">무료 자료실</Link></Button></div></div>
 <div className={styles.heroArt} aria-hidden="true"><div className={styles.artBackdrop}/><div className={styles.heroBookBack}><span>PASSION ACADEMY</span><strong>GLOBAL<br/>MARKETING</strong><GlobeMark/></div><div className={styles.heroBook}><span>PASSION<br/>ACADEMY<span>.</span></span><div className={styles.heroBookLine}/><strong>Marketing<br/>Field Notes</strong><div className={styles.heroBookBottom}>실무에서 시작하는 마케팅 <ArrowUpRight size={21}/></div></div><div className={styles.heroTagCard}><BookOpen size={20}/><div><b>실무 전자책</b><small>공개 준비 중</small></div></div></div></section>
 <section className={styles.section}><div className={styles.sectionHeading}><div><h2>어떤 주제를 준비하고 있나요?</h2><p>필요한 분야의 자료부터 살펴보세요.</p></div></div><div className={styles.quickGrid}>
 {[{title:"마케팅 인사이트",desc:"공개 칼럼과 트렌드",href:"/time/blog",Icon:FileText},{title:"실무 전자책",desc:"단계별 실행 가이드",href:"/time/academy/store",Icon:BookOpen},{title:"영상·콘텐츠",desc:"공개 콘텐츠 자료실",href:"/time/academy/resources",Icon:Play},{title:"맞춤 전략 상담",desc:"기본 상담 무료",href:"/time/quote",Icon:MessageSquare}].map(({title,desc,href,Icon})=><Link key={title} href={href} className={styles.quickLink}><Card className={styles.quickCard}><span className={styles.quickIcon}><Icon size={23} strokeWidth={1.6}/></span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={17} className={styles.quickArrow}/></Card></Link>)}</div></section>
 <section className={styles.section}><div className={styles.sectionHeading}><div><h2>실무 전자책</h2><p>열정의시간의 마케팅 경험을 담은 가이드</p></div><Button asChild variant="ghost"><Link href="/time/academy/store">전체 보기 <ArrowRight size={17}/></Link></Button></div><BookGrid limit={3}/><p className={styles.releaseNote}><span/> 전자책 판매 및 회원가입은 준비 중입니다.</p></section>
 <section className={styles.consult}><div className={styles.consultIcon}><Sparkles size={24}/></div><div><h2>우리 병원에 맞는 전략이 필요하신가요?</h2><p>기본 상담은 무료, 맞춤 전략안은 범위와 비용을 협의합니다.</p></div><Button asChild variant="outline"><Link href="/time/quote">상담 문의 <ArrowRight size={17}/></Link></Button></section></>;
}
function GlobeMark(){return <div className={styles.globeMark}><span/><span/><span/></div>}
