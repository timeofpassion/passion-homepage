"use client";
import { useEffect,useState } from "react";
import Link from "next/link";
import { api } from "./member-api";
import { Badge,Button,Card,CardContent,CardHeader } from "./primitives";
import styles from "../academy.module.css";
type Report={report_id:string;post_id:string;title:string;body:string;reason:string;reported_at:string;hidden:boolean};
export default function MemberModeration({request=api}:{request?:typeof api}){
 const [reports,setReports]=useState<Report[]>([]),[busy,setBusy]=useState(true),[message,setMessage]=useState(""),[loaded,setLoaded]=useState(false);
 async function refresh(){setBusy(true);setLoaded(false);setReports([]);setMessage("");try{setReports((await request<{reports:Report[]}>("moderation")).reports);setLoaded(true);}catch(e){setMessage((e as Error).message);}finally{setBusy(false);}}
 useEffect(()=>{void refresh();},[]);
 async function resolve(report:Report,action:"hide"|"dismiss"){
   if(!window.confirm(action==="hide"?"게시글을 회원에게 숨기고 신고를 처리할까요?":"게시글은 그대로 두고 신고를 종결할까요?"))return;
   setBusy(true);setMessage("");
   try{await request("moderation",{report_id:report.report_id,action});await refresh();}catch(e){setMessage((e as Error).message);setBusy(false);}
 }
 return <div className={styles.memberStack}><Card><CardHeader><Badge>운영자 전용</Badge><h1 className={styles.memberTitle}>게시글 신고 관리</h1><p>접수된 신고를 확인하고 처리합니다. 처리 기록은 별도 보관됩니다.</p></CardHeader><CardContent className={styles.memberStack}><Button variant="outline" disabled={busy} onClick={()=>void refresh()}>새로고침</Button><Button asChild variant="ghost"><Link href="/time/academy/community">커뮤니티 돌아가기</Link></Button>{busy&&<p role="status">처리 중입니다.</p>}{message&&<p role="alert">{message}</p>}{loaded&&!reports.length&&<p>처리할 신고가 없습니다.</p>}{reports.map(r=><Card key={r.report_id}><CardHeader><Badge>{r.hidden?"이미 숨김":"공개 중"}</Badge><h2>{r.title}</h2><small>{new Date(r.reported_at).toLocaleString("ko-KR")}</small></CardHeader><CardContent className={styles.memberStack}><details><summary>게시글 내용 확인</summary><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{r.body}</p></details><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}><strong>신고 사유:</strong> {r.reason}</p><Button disabled={busy} onClick={()=>void resolve(r,"hide")}>게시글 숨김 · 신고 처리</Button><Button variant="outline" disabled={busy} onClick={()=>void resolve(r,"dismiss")}>신고만 종결</Button></CardContent></Card>)}</CardContent></Card></div>;
}
