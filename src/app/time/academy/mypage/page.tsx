import Link from "next/link";
import {LibraryBig} from "lucide-react";
import {Button,Card} from "../ui/primitives";
import styles from "../academy.module.css";
export default function Library(){return <><div className={styles.pageHeading}><h1>내 서재</h1><p>구매한 자료를 모아 보는 공간입니다.</p></div><Card className={styles.empty}><LibraryBig size={40}/><h2>내 서재를 준비하고 있습니다</h2><p>회원가입 및 구매가 시작되면 이용할 수 있습니다.</p><Button asChild><Link href="/time/academy/store">전자책 둘러보기</Link></Button></Card></>;}
