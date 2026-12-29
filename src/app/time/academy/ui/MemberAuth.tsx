"use client";
import { useEffect,useState, type FormEvent } from "react";
import Link from "next/link";
import { Button, Card, CardHeader, CardContent, Input, Badge } from "./primitives";
import { api, type Session } from "./member-api";
import styles from "../academy.module.css";
type Config={providers:string[];terms:string;privacy:string;consent:string};
export default function MemberAuth({config}:{config:Config}){
 const [session,setSession]=useState<Session|null>(null),[email,setEmail]=useState(""),[nickname,setNickname]=useState(""),[consent,setConsent]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 async function refresh(){try{const s=await api<Session>("session");setSession(s);setNickname(s.profile?.nickname??"");}catch(e){setMessage((e as Error).message);}}
 useEffect(()=>{void refresh();},[]);
 async function run(action:()=>Promise<void>){setBusy(true);setMessage("");try{await action();}catch(e){setMessage((e as Error).message);}finally{setBusy(false);}}
 function login(provider:string){void run(async()=>{const r=await api<{url?:string;sent?:boolean}>("login",{provider,email,consent});if(r.url)window.location.assign(r.url);else if(r.sent)setMessage("인증 링크를 보냈습니다. 이메일을 확인해 주세요.");});}
 async function save(e:FormEvent){e.preventDefault();await run(async()=>{await api("profile",{nickname,consent});await refresh();setMessage("회원 설정을 완료했습니다.");});}
 const accepted=session?.profile?.consent_version===config.consent;
 const agree=<label className={styles.memberConsent}><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span><Link href={config.terms} target="_blank" rel="noopener noreferrer">이용약관</Link> 및 <Link href={config.privacy} target="_blank" rel="noopener noreferrer">개인정보 처리 안내</Link>를 읽고 동의합니다.</span></label>;
 return <div className={styles.centerPage}><Card className={styles.authCard}><CardHeader><Badge>PASSION COMMUNITY</Badge><h1 className={styles.memberTitle}>{session?.signedIn?(accepted?"회원 계정":"회원 프로필 설정"):"PASSION ACADEMY 시작하기"}</h1></CardHeader><CardContent className={styles.memberStack}>
 {session===null?<p>연결 상태 확인 중입니다.</p>:session.signedIn?(accepted?<><p><b>{session.profile?.nickname}</b>님, 환영합니다.</p><Button asChild><Link href="/time/academy/community">커뮤니티 들어가기</Link></Button>{session.moderator&&<Button asChild variant="outline"><Link href="/time/academy/admin">신고 관리</Link></Button>}<Button variant="outline" disabled={busy} onClick={()=>void run(async()=>{await api("logout",{});setConsent(false);await refresh();})}>로그아웃</Button></>:<form className={styles.memberStack} onSubmit={save}><label htmlFor="nickname">닉네임</label><Input id="nickname" value={nickname} onChange={e=>setNickname(e.target.value)} minLength={2} maxLength={24} required/>{agree}<Button type="submit" disabled={!consent||busy}>회원 설정 완료</Button><Button type="button" variant="ghost" disabled={busy} onClick={()=>void run(async()=>{await api("logout",{});await refresh();})}>로그아웃</Button></form>):<>
 {agree}
 {["kakao","naver","google"].map(p=><Button key={p} variant="outline" type="button" disabled={!config.providers.includes(p)||!consent||busy} onClick={()=>login(p)}>{{kakao:"카카오",naver:"네이버",google:"구글"}[p]}로 시작하기{!config.providers.includes(p)?" (준비 중)":""}</Button>)}
 {config.providers.includes("email")&&<form className={styles.memberStack} onSubmit={e=>{e.preventDefault();login("email");}}><label htmlFor="member-email">이메일로 시작하기</label><Input id="member-email" type="email" required value={email} onChange={e=>setEmail(e.target.value)} maxLength={254}/><Button type="submit" disabled={!consent||busy}>인증 링크 받기</Button></form>}
 </>}
 {message&&<p role="status" className={styles.memberAlert}>{message}</p>}
 <Button asChild variant="ghost"><Link href="/time/academy">아카데미 홈</Link></Button>
 </CardContent></Card></div>;
}
