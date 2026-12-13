import KakaoCountryPick from "./proof/KakaoCountryPick";
import styles from "./proof/Proof.module.css";

export default function CTASection() {
  return <section className={`${styles.section} ${styles.wrap}`}><KakaoCountryPick /></section>;
}
