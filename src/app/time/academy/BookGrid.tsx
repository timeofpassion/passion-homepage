import {loadBooks} from "@/lib/academy/catalog";
import { Card } from "./ui/primitives";
import Catalog from "./ui/Catalog";
import { BookOpen } from "lucide-react";
import styles from "./academy.module.css";

export default async function BookGrid({limit,filterable=false}: {limit?:number;filterable?:boolean}) {
 const books=await loadBooks();
 if (!books?.length) return <Card className={styles.empty}><BookOpen size={30}/><h3>{books===null?"자료 목록을 연결하는 중입니다":"공개 예정 자료를 준비하고 있습니다"}</h3><p>잠시 후 다시 방문해 주세요.</p></Card>;
 return <Catalog books={books.slice(0,limit??books.length)} filterable={filterable}/>;
}
