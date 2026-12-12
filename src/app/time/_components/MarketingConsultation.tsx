import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionLabel from "@/components/SectionLabel";
import styles from "./MarketingContent.module.css";

export default function MarketingConsultation() {
  return (
    <section className={`${styles.section} ${styles.consultation}`}>
      <Reveal>
        <SectionLabel>상담</SectionLabel>
        <h2>지금 병원에 필요한 미디어부터 살펴보세요</h2>
        <p>운영 중인 채널과 문의·예약 흐름을 진단하고, 함께 맡길 범위를 정합니다.</p>
        <div className={styles.actions}>
          <Link href="/time/diagnosis" className="btn-primary">무료 진단</Link>
          <Link href="/time/quote" className="btn-ghost">견적 의뢰</Link>
        </div>
      </Reveal>
    </section>
  );
}
