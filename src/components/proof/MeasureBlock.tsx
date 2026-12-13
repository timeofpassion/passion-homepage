import Link from "next/link";
import styles from "./Proof.module.css";

const measures = [
  ["AI 답변", "매달 같은 질문으로 챗GPT·제미나이·네이버 AI 브리핑에 병원이 나오는지 잽니다."],
  ["홈페이지 방문", "GA4·구글 서치콘솔·네이버 서치어드바이저로, 광고로 들어온 방문을 뺀 숫자를 봅니다."],
  ["광고", "네이버·메타 광고는 매일 아침 잔액·클릭·문의를 점검합니다."],
  ["보고", "원장님 성과판에 매달 같은 기준으로 올립니다."],
] as const;

export default function MeasureBlock() {
  return (
    <section className={styles.section}>
      <h2>성과는 이렇게 잽니다</h2>
      <dl className={styles.measure}>{measures.map(([title, description]) => (
        <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
      ))}</dl>
      <div className={styles.actions}>
        <Link href="/time/diagnosis" className="btn-primary">우리 병원 무료 진단</Link>
      </div>
    </section>
  );
}
