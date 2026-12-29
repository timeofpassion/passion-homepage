"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, LibraryBig, UserRound, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./primitives";
import styles from "../academy.module.css";

const base = "/time/academy";
const links = [{href:base,label:"홈"}, {href:base+"/resources",label:"자료실"}, {href:base+"/store",label:"전자책"}, {href:base+"/community",label:"커뮤니티"}];
export default function Navigation() {
  const path=usePathname(), [open,setOpen]=useState(false);
  return <header className={styles.header}><div className={styles.headerInner}>
    <Link href={base} className={styles.brand} aria-label="PASSION ACADEMY 홈"><span className={styles.brandMark}>P<span>.</span></span><span>PASSION<span className={styles.brandSub}>ACADEMY</span></span></Link>
    <nav className={styles.desktopNav} aria-label="아카데미 메뉴">{links.map(l=><Link key={l.href} href={l.href} aria-current={(l.href===base?path===base:path.startsWith(l.href))?"page":undefined}>{l.label}</Link>)}</nav>
    <div className={styles.headerActions}><Button asChild variant="ghost" className={styles.desktopOnly}><Link href="/time"><ArrowUpRight size={16}/> 열정의시간</Link></Button><Button asChild variant="ghost" size="icon" className={styles.desktopOnly}><Link href={base+"/mypage"} aria-label="내 서재"><LibraryBig size={19}/></Link></Button><Button asChild variant="outline"><Link href={base+"/auth"}><UserRound size={17}/> 로그인</Link></Button><Button variant="ghost" size="icon" type="button" className={styles.mobileOnly} aria-label={open?"메뉴 닫기":"메뉴 열기"} aria-expanded={open} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</Button></div>
  </div>{open&&<nav className={styles.mobileNav} aria-label="모바일 메뉴">{[...links,{href:base+"/mypage",label:"내 서재"},{href:"/time",label:"열정의시간"}].map(l=><Link key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</Link>)}</nav>}</header>;
}
