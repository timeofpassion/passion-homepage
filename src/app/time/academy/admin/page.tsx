import OperatorPanel from "../ui/OperatorPanel";
import {operatorConfig} from "@/lib/academy/operator-config";
import type { Metadata } from "next";
import Link from "next/link";
import { academyConfig } from "@/lib/academy/community-config";
import { communityClient,memberSession } from "@/lib/academy/community-server";
import MemberModeration from "../ui/MemberModeration";
import { Button,Card,CardContent,CardHeader } from "../ui/primitives";
import styles from "../academy.module.css";
export const dynamic="force-dynamic";
export const metadata: Metadata={title:"커뮤니티 운영 | PASSION ACADEMY",robots:{index:false,follow:false}};
export default async function Admin(){
 if(operatorConfig())return <OperatorPanel/>;
 const cfg=academyConfig();
 const client=cfg?await communityClient():null;
 const session=client?await memberSession(client):null;
 const allowed=client&&session?.profile?.consent_version===cfg?.consent&&(await client.rpc("academy_moderator_status")).data===true;
 return <div className={styles.centerPage}>{allowed?<MemberModeration/>:<Card><CardHeader><h1>커뮤니티 운영</h1></CardHeader><CardContent className={styles.memberStack}><p>승인된 아카데미 운영자만 접근할 수 있습니다.</p><Button asChild variant="outline"><Link href="/time/academy/auth">회원 계정</Link></Button></CardContent></Card>}</div>;
}
