import Link from "next/link";
import {operatorConfig} from "@/lib/academy/operator-config";
import { academyConfig } from "@/lib/academy/community-config";
import MemberAuth from "../ui/MemberAuth";
import {Mail,MessageCircle,LockKeyhole,ArrowLeft} from "lucide-react";
import {Button,Card,CardHeader,CardTitle,CardDescription,CardContent,Badge} from "../ui/primitives";
import styles from "../academy.module.css";
export default function Auth(){const cfg=academyConfig();if(cfg)return <MemberAuth config={{providers:cfg.providers,terms:cfg.terms,privacy:cfg.privacy,consent:cfg.consent}}/>;return <div className={styles.centerPage}><Card className={styles.authCard}><CardHeader><span className={styles.authIcon}><LockKeyhole size={24}/></span><Badge>회원가입 준비 중</Badge><CardTitle>PASSION ACADEMY 시작하기</CardTitle><CardDescription>회원 시스템 연결 후 이용하실 수 있습니다. 현재 개인정보는 수집하지 않습니다.</CardDescription></CardHeader><CardContent className={styles.providerList}>{[{name:"카카오",Icon:MessageCircle,cls:styles.kakao},{name:"네이버",Icon:null,cls:styles.naver},{name:"구글",Icon:null,cls:styles.google},{name:"이메일",Icon:Mail,cls:styles.email}].map(({name,Icon,cls})=><Button key={name} type="button" variant="outline" disabled className={styles.provider}><span className={cls}>{Icon?<Icon size={18}/>:name==="네이버"?"N":"G"}</span>{name}로 시작하기</Button>)}{operatorConfig()&&<Button asChild variant="outline"><Link href="/time/academy/admin">운영자 로그인</Link></Button>}<Button asChild variant="ghost"><Link href="/time/academy"><ArrowLeft size={17}/> 아카데미 홈</Link></Button></CardContent></Card></div>;}
