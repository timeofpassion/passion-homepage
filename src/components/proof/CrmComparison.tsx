import styles from "./Proof.module.css";

const columns = ["일반 마케팅 대행", "CRM 프로그램만", "열정의시간(대행 + 시스템)"];
const rows = [
  { title: "마케팅 실행", values: ["○", "✕", "○"] },
  { title: "상담·예약 기록 시스템", values: ["✕", "○", "○"] },
  { title: "매달 성과 보고", values: ["○", "직접", "○"] },
  { title: "병원에 맞춰 시스템 고치기", values: ["✕", "✕", "○"] },
];

export default function CrmComparison() {
  return (
    <section className={styles.section}>
      <h2>대행만, 프로그램만, 둘 다</h2>
      <table className={styles.comparison}>
        <thead><tr><td />{columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{rows.map(({ title, values }) => (
          <tr key={title}><th scope="row">{title}</th>{values.map((value, index) => <td key={index}>{value}</td>)}</tr>
        ))}</tbody>
      </table>
      <div className={styles.mobileComparison}>{columns.map((column, index) => (
        <article key={column} className={`${styles.product} ${index === 2 ? styles.highlight : ""}`}>
          <h3>{column}</h3>
          <dl className={styles.comparisonList}>{rows.map(({ title, values }) => <div key={title}><dt>{title}</dt><dd>{values[index]}</dd></div>)}</dl>
        </article>
      ))}</div>
    </section>
  );
}
