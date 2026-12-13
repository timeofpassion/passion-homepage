import type { CountryId } from "@/data/nav";
import TrustBlock from "./TrustBlock";
import KakaoCountryPick from "./KakaoCountryPick";
import styles from "./Proof.module.css";

export default function ProofConsultation({ country }: { country?: CountryId }) {
  return (
    <div className={styles.wrap} style={{ display: "grid", gap: "3rem" }}>
      <TrustBlock />
      <KakaoCountryPick defaultCountry={country} />
    </div>
  );
}
