"use client";
import { useMemo,useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Search, SlidersHorizontal } from "lucide-react";
import type { Book } from "@/lib/academy/catalog";
import { Badge, Button, Card, CardContent, Input } from "./primitives";
import BookCover from "./BookCover";
import styles from "../academy.module.css";

export default function Catalog({books,filterable=false}: {books:Book[];filterable?:boolean}) {
 const [query,setQuery]=useState(""),[category,setCategory]=useState("전체");
 const categories=["전체",...new Set(books.map(b=>b.category))];
 const filtered=useMemo(()=>books.filter(b=>(category==="전체"||b.category===category)&&`${b.title} ${b.description} ${b.category}`.toLowerCase().includes(query.trim().toLowerCase())),[books,query,category]);
 return <>{filterable&&<div className={styles.filters}><div className={styles.search}><Search size={19}/><Input aria-label="전자책 검색" placeholder="책 제목, 주제 검색" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className={styles.filterBar}><SlidersHorizontal size={17} className={styles.filterIcon}/>{categories.map(c=><Button key={c} variant={category===c?"secondary":"ghost"} size="sm" type="button" aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</Button>)}</div><p className={styles.results} aria-live="polite">전자책 {filtered.length}종</p></div>}
 {filtered.length?<div className={styles.bookGrid}>{filtered.map(book=><Link href={`/time/academy/store/${book.slug}`} key={book.slug} className={styles.bookLink}><Card className={styles.bookCard}><BookCover book={book}/><CardContent className={styles.bookInfo}><div className={styles.bookMeta}><span>{book.category}</span><Badge>출시 예정</Badge></div><h3>{book.title}</h3><p>{book.description}</p><div className={styles.bookBottom}><span><BookOpen size={15}/> 전자책</span><span className={styles.bookArrow}><ArrowUpRight size={19}/></span></div></CardContent></Card></Link>)}</div>:<Card className={styles.empty}><BookOpen size={30}/><h3>검색 결과가 없습니다</h3><p>다른 검색어 또는 카테고리를 선택해 보세요.</p><Button variant="outline" onClick={()=>{setQuery("");setCategory("전체")}}>검색 초기화</Button></Card>}</>;
}
