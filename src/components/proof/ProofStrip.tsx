import ClientMarquee from "@/components/ClientMarquee";
import styles from "./Proof.module.css";

const facts = [
  ["5개 나라", "국내·중국·일본·영미권·대만을 한 팀이 운영"],
  ["외국인환자 유치업 등록", "등록번호 A-2025-01-02-06178"],
  ["2019년부터", "병원 마케팅 · 2023년 설립"],
] as const;

export default function ProofStrip() {
  return (
    <section className={`${styles.section} ${styles.strip}`} aria-label="열정의시간">
      <div className={`${styles.wrap} ${styles.stripInner}`}>
        <div className={styles.facts}>{facts.map(([title, description]) => (
          <div key={title}><strong>{title}</strong><p>{title === "외국인환자 유치업 등록"
            ? <a href="/time/foreign-patient-cert.png" target="_blank" rel="noopener noreferrer">{description} · 등록증 보기</a>
            : description}</p></div>
        ))}</div>
        <ClientMarquee compact />
      </div>
    </section>
  );
}
