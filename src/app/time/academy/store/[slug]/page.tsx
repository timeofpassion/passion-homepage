import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import { ArrowLeft, BookOpen, LockKeyhole } from "lucide-react";
import {bookBySlug} from "@/lib/academy/catalog";
import {Badge,Button,Card} from "../../ui/primitives";
import BookCover from "../../ui/BookCover";
import styles from "../../academy.module.css";
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const book=await bookBySlug((await params).slug);return {title:book?.title??"전자책",robots:{index:false,follow:false}};}
export default async function BookPage({params}:Props){const book=await bookBySlug((await params).slug);if(!book)notFound();return <><Button asChild variant="ghost"><Link href="/time/academy/store"><ArrowLeft size={17}/> 전자책 목록</Link></Button><div className={styles.detailGrid}><Card className={styles.detailCover}><BookCover book={book}/></Card><div className={styles.detailInfo}><div className={styles.bookMeta}><span>{book.category}</span><Badge>출시 예정</Badge></div><h1>{book.title}</h1><p className={styles.detailDescription}>{book.description}</p><div className={styles.detailFacts}><span><BookOpen size={18}/> 전자책</span><span>제공: 열정의시간</span></div><Card className={styles.statusCard}><LockKeyhole size={22}/><div><h3>판매 준비 중</h3><p>판매 원본 검수와 결제 시스템 연동 후 구매가 가능합니다.</p></div></Card><Button asChild variant="outline" size="lg"><Link href="/time/academy/checkout">판매 준비 상태 확인</Link></Button></div></div></>;}
