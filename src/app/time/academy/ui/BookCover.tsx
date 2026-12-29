import type { Book } from "@/lib/academy/catalog";
import { BookOpen, Globe2, Code2, Megaphone, Video, Search, MessageCircle, LayoutTemplate, ClipboardCheck } from "lucide-react";
import styles from "../academy.module.css";

const designs = {
 "blog-ai-search": {shade:"#dbe8d9",ink:"#233f32",word:"SEARCH",Icon:Search},
 "reviewer-marketing": {shade:"#f1dfc2",ink:"#593a21",word:"GROWTH",Icon:Megaphone},
 "claude-code-setup": {shade:"#282e37",ink:"#f7ead7",word:"AI SYSTEM",Icon:Code2},
 "medical-xiaohongshu": {shade:"#f2d5d2",ink:"#7c2f34",word:"GLOBAL",Icon:Globe2},
 "youtube-global": {shade:"#d9e5f4",ink:"#263e60",word:"VIDEO",Icon:Video},
 "medical-ad-review": {shade:"#e3e4d5",ink:"#3b462d",word:"MEDICAL",Icon:ClipboardCheck},
 "blog-homepage": {shade:"#e5ddee",ink:"#493b67",word:"DESIGN",Icon:LayoutTemplate},
 "line-setup": {shade:"#cde7dc",ink:"#245d40",word:"CHANNEL",Icon:MessageCircle},
 "youtube-channel-setup": {shade:"#f2dcca",ink:"#6b3927",word:"CREATOR",Icon:Video},
};
export default function BookCover({book}: {book:Book}) {
  const d=designs[book.slug as keyof typeof designs]??{shade:"#e9e6e1",ink:"#27272a",word:"MARKETING",Icon:BookOpen};
  const Icon=d.Icon;
  return <div className={styles.coverStage} style={{"--cover-bg":d.shade,"--cover-ink":d.ink} as React.CSSProperties} aria-hidden="true"><div className={styles.cover}><div className={styles.coverBrand}>PASSION<br/>ACADEMY<span>.</span></div><Icon className={styles.coverIcon} size={40} strokeWidth={1.15}/><div className={styles.coverTitle}>{book.title}</div><div className={styles.coverFoot}>{d.word} <span>실무 가이드</span></div></div></div>;
}
