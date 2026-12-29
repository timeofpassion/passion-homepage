import type { Metadata } from "next";
import { academyConfig } from "@/lib/academy/community-config";
import MemberBoard from "../ui/MemberBoard";
import Link from "next/link";
import { ArrowRight, BookOpen, CircleHelp, Globe2, LockKeyhole, Megaphone, MessageCircle, PenLine, ShieldCheck, Sparkles, Users } from "lucide-react";
import { Badge, Button, Card } from "../ui/primitives";
import styles from "../academy.module.css";

export const metadata: Metadata = {
  title: "커뮤니티 | PASSION ACADEMY",
  description: "열정의시간의 원장님·마케팅 실무자 커뮤니티",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.timeofpassion.com/time/academy/community" },
};

const base = "/time/academy/community";
const boards = [
  { id: "all", title: "전체 게시판", description: "커뮤니티의 소식과 주제를 한눈에 확인하세요.", access: "mixed", Icon: MessageCircle },
  { id: "notice", title: "공지사항", description: "아카데미 운영 소식과 이용 안내를 확인하세요.", access: "public", Icon: Megaphone },
  { id: "introductions", title: "가입 인사", description: "어떤 일을 하고 있는지 편하게 소개하고 인사해 보세요.", access: "member", Icon: Users },
  { id: "questions", title: "실무 Q&A", description: "마케팅 실무 중 막히는 부분을 질문하고 함께 해결하는 공간입니다.", access: "member", Icon: CircleHelp },
  { id: "clinic", title: "병원 운영·마케팅", description: "원장님과 병원 마케팅 담당자의 현장 경험을 나누는 공간입니다.", access: "member", Icon: MessageCircle },
  { id: "global", title: "해외 마케팅", description: "해외 고객 유입과 국가별 채널 운영 경험을 나누세요.", access: "member", Icon: Globe2 },
  { id: "ai", title: "AI·자동화", description: "AI 도구와 실무 자동화 활용 방법을 함께 연구하세요.", access: "member", Icon: Sparkles },
  { id: "share", title: "노하우·자료 공유", description: "직접 만든 체크리스트, 사례, 실무 팁을 공유하는 공간입니다.", access: "member", Icon: BookOpen },
] as const;

function boardHref(id: string) { return id === "all" ? base : base + "?board=" + id; }

export default async function Community({ searchParams }: { searchParams: Promise<{ board?: string | string[] }> }) {
  const query = await searchParams;
  const config = academyConfig();
  const current = boards.find((board) => board.id === query.board) ?? boards[0];
  const memberOnly = current.access === "member";
  const showNotice = current.id === "all" || current.id === "notice";
  return <div className={styles.community}>
    <div className={styles.communityHero}>
      <div><div className={styles.communityEyebrow}><span/> PASSION COMMUNITY</div><h1>실무자들이 함께<br/>성장하는 공간.</h1><p>마케팅을 고민하는 원장님과 실무자가 경험을 나누고, 서로 질문하며 배울 수 있는 커뮤니티입니다.</p></div>
      <div className={styles.communityHeroArt} aria-hidden="true"><div><MessageCircle size={36} strokeWidth={1.5}/></div><div><Users size={38} strokeWidth={1.5}/></div><div><Sparkles size={27} strokeWidth={1.5}/></div></div>
    </div>
    <div className={styles.communityLayout}>
      <aside className={styles.communitySidebar}>
        <Card className={styles.communityMenu}>
          <h2>게시판</h2>
          <nav aria-label="커뮤니티 게시판">{boards.map(({id,title,access,Icon})=><Link prefetch={false} key={id} href={boardHref(id)} aria-current={current.id===id?"page":undefined}><Icon size={18} strokeWidth={1.7}/><span>{title}</span>{access==="member"&&<LockKeyhole className={styles.communityLock} size={13} aria-label="회원 전용"/>}</Link>)}</nav>
        </Card>
        <Card className={styles.communitySideCard}><BookOpen size={21}/><h3>아카데미 자료실</h3><p>공개 칼럼과 실무 전자책을 함께 살펴보세요.</p><Link href="/time/academy/resources">자료실 보기 <ArrowRight size={15}/></Link></Card>
      </aside>
      <section className={styles.communityFeed} aria-labelledby="board-heading">
        <div className={styles.communityFeedHeading}><div><div className={styles.communityBoardMeta}><Badge>{current.access==="member"?"회원 전용":current.access==="public"?"공개":"전체"}</Badge></div><h2 id="board-heading">{current.title}</h2><p>{current.description}</p></div>{!config&&<Button type="button" disabled><PenLine size={17}/> 글쓰기</Button>}</div>
        {showNotice&&<Card className={styles.communityNotice}><div className={styles.communityNoticeLabel}><Megaphone size={17}/><span>운영 안내</span><Badge>공지</Badge></div><h3>{config?"PASSION COMMUNITY 이용 안내":"PASSION COMMUNITY 오픈 준비 중"}</h3><p>{config?"회원 로그인 후 질문, 답변, 경험 공유, 댓글을 이용할 수 있습니다. 환자·고객의 개인정보는 게시하지 마세요.":"회원 가입이 시작되면 질문, 답변, 경험 공유, 댓글을 이용할 수 있습니다. 지금은 게시판 구성과 운영 안내를 둘러볼 수 있습니다."}</p><small>열정의시간 · 운영팀</small></Card>}
        {config?<MemberBoard key={current.id} board={current.id} consentVersion={config.consent}/>:<Card className={styles.communityBoard}>
          <div className={styles.communityListHeader}><span>게시글</span><span>등록일</span><span>댓글</span></div>
          <div className={styles.communityEmpty}><div className={styles.communityEmptyIcon}>{memberOnly?<LockKeyhole size={29} strokeWidth={1.6}/>:<MessageCircle size={29} strokeWidth={1.6}/>}</div><h3>{memberOnly?"회원 전용 게시판입니다":"아직 등록된 회원 게시글이 없습니다"}</h3><p>{memberOnly?"회원 시스템 연결 후 이곳에서 글과 댓글을 읽고 작성할 수 있습니다.":"정식 오픈 후 새로운 질문과 이야기가 이곳에 쌓입니다."}</p><Button asChild variant="outline"><Link href="/time/academy/auth">회원가입 준비 현황 <ArrowRight size={16}/></Link></Button></div>
        </Card>}
      </section>
      <aside className={styles.communityRight}>
        <Card className={styles.communityJoin}><div className={styles.communityJoinIcon}><Users size={24}/></div><h2>함께하는 마케팅</h2><p>궁금한 것은 묻고, 경험과 노하우는 나누는 공간을 준비하고 있습니다.</p><Badge>{config?"회원 커뮤니티":"회원가입 준비 중"}</Badge><Button asChild><Link href="/time/academy/auth">{config?"회원가입 · 로그인":"회원가입 안내"} <ArrowRight size={16}/></Link></Button></Card>
        <Card className={styles.communityRules}><div><ShieldCheck size={20}/><h2>커뮤니티 이용 원칙</h2></div><ul><li>서로 존중하며 실무 경험을 나눕니다.</li><li>환자·고객 개인정보는 공유하지 않습니다.</li><li>무단 광고, 스팸 및 저작권 침해는 금지합니다.</li><li>개별 맞춤 전략안은 별도 유료 상담으로 진행합니다.</li></ul></Card>
      </aside>
    </div>
  </div>;
}
