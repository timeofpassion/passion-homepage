import Link from "next/link";
import { loadBooks } from "@/lib/academy/catalog";
import styles from "./academy.module.css";

export default async function BookGrid({limit}: {limit?: number}) {
  const books = await loadBooks();
  if (books === null) return <p className={styles.muted}>자료 목록을 불러오지 못했습니다. 잠시 후 다시 방문해 주세요.</p>;
  if (!books.length) return <p className={styles.muted}>공개 예정 자료를 준비하고 있습니다.</p>;
  return <div className={styles.grid}>{books.slice(0,limit??books.length).map(book=>
    <Link key={book.slug} href={`/time/academy/store/${book.slug}`} className={styles.card}>
      <span className={styles.pill}>{book.category}</span><h3>{book.title}</h3><p>{book.description}</p>
      <p>출시 준비 중 · 구매 불가</p>
    </Link>)}</div>;
}
