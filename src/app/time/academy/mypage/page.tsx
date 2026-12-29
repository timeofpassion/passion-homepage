import Link from "next/link";
import type {Metadata} from "next";
import {LibraryBig} from "lucide-react";
import {academyConfig} from "@/lib/academy/community-config";
import {Button,Card} from "../ui/primitives";
import MemberLibrary from "../ui/MemberLibrary";
import styles from "../academy.module.css";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"내 서재 | PASSION ACADEMY",robots:{index:false,follow:false}};
export default function Library(){
 const config=academyConfig();
 return <><div className={styles.pageHeading}><h1>내 서재</h1><p>구매한 자료를 모아 보는 공간입니다.</p></div>{config?<MemberLibrary consentVersion={config.consent}/>:<Card className={styles.empty}><LibraryBig size={40}/><h2>내 서재를 준비하고 있습니다</h2><p>회원가입 및 구매가 시작되면 이용할 수 있습니다.</p><Button asChild><Link href="/time/academy/store">전자책 둘러보기</Link></Button></Card>}</>;
}
