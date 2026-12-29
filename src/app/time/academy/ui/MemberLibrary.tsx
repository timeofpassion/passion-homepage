"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {LibraryBig} from "lucide-react";
import {api,type Session} from "./member-api";
import {Badge,Button,Card,CardHeader,CardContent} from "./primitives";
import styles from "../academy.module.css";
type Order={id:string;product_slug:string;product_title:string;amount_krw:number;status:"pending"|"paid"|"cancelled"|"refunded";created_at:string;paid_at:string|null};
const labels={pending:"결제 대기",paid:"결제 완료",cancelled:"취소",refunded:"환불"};
export default function MemberLibrary({consentVersion}:{consentVersion:string}){
 const [orders,setOrders]=useState<Order[]>([]),[state,setState]=useState<"loading"|"login"|"profile"|"ready"|"error">("loading");
 async function load(){setState("loading");try{
   const s=await api<Session>("session");
   if(!s.signedIn){setState("login");return;}
   if(s.profile?.consent_version!==consentVersion){setState("profile");return;}
   const data=await api<{orders:Order[]}>("purchases");setOrders(data.orders);setState("ready");
 }catch{setState("error");}}
 useEffect(()=>{void load();},[consentVersion]);
 if(state==="loading")return <Card className={styles.empty}><p role="status">구매 내역 확인 중입니다.</p></Card>;
 if(state==="error")return <Card className={styles.empty}><p role="alert">구매 내역을 불러올 수 없습니다.</p><Button onClick={()=>void load()}>다시 시도</Button></Card>;
 if(state==="login"||state==="profile")return <Card className={styles.empty}><LibraryBig size={40}/><h2>{state==="login"?"로그인이 필요합니다":"회원 설정이 필요합니다"}</h2><Button asChild><Link href="/time/academy/auth">회원 계정으로 이동</Link></Button></Card>;
 if(!orders.length)return <Card className={styles.empty}><LibraryBig size={40}/><h2>구매 내역이 없습니다</h2><p>전자책 판매 시작 후 구매한 자료를 확인할 수 있습니다.</p><Button asChild><Link href="/time/academy/store">전자책 둘러보기</Link></Button></Card>;
 return <div className={styles.memberStack}>{orders.map(o=><Card key={o.id}><CardHeader><Badge>{labels[o.status]}</Badge><h2>{o.product_title}</h2></CardHeader><CardContent><p>{o.amount_krw.toLocaleString("ko-KR")}원 · {new Date(o.created_at).toLocaleDateString("ko-KR")}</p><p>다운로드 기능은 준비 중입니다.</p><Button asChild variant="outline"><Link href={"/time/academy/store/"+o.product_slug}>상품 보기</Link></Button></CardContent></Card>)}</div>;
}
