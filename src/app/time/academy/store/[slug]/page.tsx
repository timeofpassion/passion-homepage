import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { bookBySlug } from "@/lib/academy/catalog";
import styles from "../../academy.module.css";
type Props = {params: Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const book=await bookBySlug((await params).slug);return {title:book?.title??"전자책",robots:{index:false,follow:false}};}
export default async function BookPage({params}:Props){const book=await bookBySlug((await params).slug);if(!book)notFound();return <><Link href="/time/academy/store">← 전자책 목록</Link><div className={styles.panel}><span className={styles.pill}>{book.category}</span><h1 className={styles.title}>{book.title}</h1><p>{book.description}</p><p>출시 준비 중 · 판매 원본 검수 및 결제 연동 후 안내합니다.</p><Link href="/time/academy/checkout" className={styles.secondary}>판매 준비 상태 확인</Link></div></>;}
