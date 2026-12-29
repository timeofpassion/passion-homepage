import Link from "next/link";
import { CreditCard } from "lucide-react";
import {Button,Card} from "../ui/primitives";
import styles from "../academy.module.css";
export default function Checkout(){return <><div className={styles.pageHeading}><h1>전자책 구매</h1><p>안전한 구매 환경을 준비하고 있습니다.</p></div><Card className={styles.empty}><CreditCard size={40}/><h2>아직 결제할 수 없습니다</h2><p>신규 PG 계약과 상품 검수가 완료되면 결제가 시작됩니다.</p><Button asChild><Link href="/time/academy/store">전자책 목록으로 돌아가기</Link></Button></Card></>;}
