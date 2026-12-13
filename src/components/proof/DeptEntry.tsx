import Link from "next/link";
import styles from "./Proof.module.css";

export default function DeptEntry() {
  return (
    <section className={styles.section}>
      <h2>진료과로 보기</h2>
      <div className={styles.dept}>
        <Link href="/time/dermatology" className={styles.product}>
          <h3>피부과 마케팅</h3>
          <p>오벨·오아로·순수안·닥터스 등 피부과와 함께한 일</p>
        </Link>
        <p>성형외과·한방병원·정형외과도 맡고 있습니다.</p>
      </div>
    </section>
  );
}
