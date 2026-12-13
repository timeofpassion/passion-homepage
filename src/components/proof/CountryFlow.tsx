import { countryDetail } from "@/data/countryDetail";
import type { CountryId } from "@/data/nav";
import styles from "./Proof.module.css";

export default function CountryFlow({ country }: { country: CountryId }) {
  const detail = countryDetail[country];
  return (
    <div className={styles.flow}>
      <span>{detail.discovery}</span>
      <span className={styles.arrow} aria-label="에서">→</span>
      <span>{detail.consultation}</span>
    </div>
  );
}
