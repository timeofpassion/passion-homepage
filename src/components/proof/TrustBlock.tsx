import { trust } from "@/data/trust";
import styles from "./Proof.module.css";

export default function TrustBlock() {
  return (
    <section className={styles.section}>
      <h2>약속하는 것과 약속하지 않는 것</h2>
      <div className={styles.trust}>{trust.map(({ title, items }) => (
        <article key={title}>
          <h3>{title}</h3>
          <ol>{items.map((item) => <li key={item}>{item}</li>)}</ol>
        </article>
      ))}</div>
    </section>
  );
}
