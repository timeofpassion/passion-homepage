import Link from "next/link";
import { koreaServiceGroups } from "@/data/nav";
import type { MediaKind } from "@/data/tripleMedia";
import styles from "./Proof.module.css";

// 국내 나라 페이지와 진료과 페이지가 같은 여섯 상품을 사용한다.
export default function DomesticProducts({ media }: { media?: MediaKind }) {
  const products = koreaServiceGroups.filter(({ id }) => !media || media === id)
    .flatMap(({ items }) => items).filter(({ href }) => href.startsWith("/time/korea/"));
  return (
    <div className={styles.products}>{products.map(({ href, label, description }) => (
      <Link key={href} href={href} className={styles.product}>
        <h3>{label}</h3><p>{description}</p>
      </Link>
    ))}</div>
  );
}
