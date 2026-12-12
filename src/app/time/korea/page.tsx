import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import { koreaServiceGroups } from "@/data/nav";
import { tripleMedia } from "@/data/tripleMedia";
import MarketingServicePage, { serviceMetadata } from "../_components/MarketingServicePage";
import MarketingConsultation from "../_components/MarketingConsultation";
import styles from "../_components/MarketingContent.module.css";

const TITLE = "국내 병원 마케팅";
const DESCRIPTION = "국내 병원 마케팅은 온드·언드·페이드를 연결해 검색부터 문의·예약까지 한 팀이 운영합니다. 병원 광고, 피부과 마케팅, 한의원 마케팅, 성형외과 마케팅을 병원 상황에 맞춰 구성합니다.";
const PATH = "/time/korea";

export const metadata = serviceMetadata("국내 병원 마케팅 — 온드·언드·페이드 통합 운영 | 열정의시간", DESCRIPTION, PATH, ["국내 병원 마케팅", "병원 광고", "피부과 마케팅", "한의원 마케팅", "성형외과 마케팅"]);

const FAQ = [
  { q: "국내 병원 마케팅은 무엇부터 시작하나요?", a: "네이버·지도 검색부터 블로그·후기, 플레이스·카카오 채널, 예약까지 현재 흐름을 진단합니다. 연결이 끊긴 지점을 찾아 채널 세팅과 운영 순서를 정합니다." },
  { q: "피부과·한의원·성형외과도 같은 방식인가요?", a: "온드·언드·페이드를 연결하는 원칙은 같습니다. 피부과 마케팅, 한의원 마케팅, 성형외과 마케팅은 진료 내용과 환자가 찾는 정보를 바탕으로 콘텐츠와 채널 비중을 맞춥니다." },
  { q: "병원 광고만 맡길 수도 있나요?", a: "필요한 상품만 맡길 수 있습니다. 다만 광고로 들어온 사람이 병원을 확인하고 문의할 수 있도록 홈페이지·플레이스·상담 채널도 함께 점검합니다." },
  { q: "누가 담당하고 성과는 어떻게 보나요?", a: "담당 PM 한 명이 창구가 됩니다. 한 성과판에서 유입·문의·예약 흐름을 확인하고 매달 보고하며, 다음 달 세 미디어의 운영 비중을 조정합니다." },
  { q: "직접 운영하거나 해외로 넓힐 수도 있나요?", a: "병원이 직접 할 부분에는 AI 마케팅 시스템을 구축하고 교육합니다. 해외로 넓힐 때도 국내·해외를 한 팀 · 한 전략 · 한 성과판으로 연결합니다." },
];

export default function KoreaMarketingPage() {
  const korea = tripleMedia.find((country) => country.id === "korea")!;
  return (
    <MarketingServicePage title={TITLE} description={DESCRIPTION} path={PATH} faq={FAQ} consultation={<MarketingConsultation />}>
      <section className={styles.section}>
        <SectionLabel>국내 손님이 오는 길</SectionLabel>
        <h2>검색에서 예약까지, 끊기지 않게 연결합니다</h2>
        <Reveal><ol className={styles.journey}>{["네이버 · 지도 검색", "블로그 · 후기", "플레이스 · 카카오 채널", "예약"].map((step, index) => <li key={step}><span>{index + 1}{index < 3 ? " →" : ""}</span>{step}</li>)}</ol></Reveal>
      </section>
      <section className={styles.section}>
        <SectionLabel>트리플 미디어 상품</SectionLabel>
        <h2>온드 · 언드 · 페이드를 함께 운영합니다</h2>
        <div className={styles.groups}>{koreaServiceGroups.map((group) => (
          <Reveal key={group.id} className={styles.group}>
            <span id={group.id} />
            <h3>{group.label} 미디어</h3>
            <p className={styles.channels}>{korea.channels[group.id]}</p>
            <div className={styles.products}>{group.items.map((item) => (
              <article key={item.href} className={styles.product}>
                <h4>{item.label}</h4>
                <p>{item.description}</p>
                {item.ready ? <Link href={item.href}>{item.label} 보기 →</Link> : <span className={styles.pending}>준비 중</span>}
              </article>
            ))}</div>
          </Reveal>
        ))}</div>
      </section>
      <section className={styles.section}>
        <SectionLabel>진행 순서</SectionLabel>
        <h2>진단 → 세팅 → 월 운영 → 매달 성과판 보고</h2>
        <ol className={styles.journey}>{[
          { title: "진단", description: "현재 채널과 검색·문의·예약 흐름을 확인하고 우선순위를 정합니다." },
          { title: "세팅", description: "홈페이지·콘텐츠·지도·상담 채널과 광고가 같은 이야기로 연결되도록 정비합니다." },
          { title: "월 운영", description: "정한 전략에 따라 콘텐츠·후기·광고를 운영하고 유입과 문의 흐름을 점검합니다." },
          { title: "매달 성과판 보고", description: "한 성과판으로 결과를 보고하고 다음 달 세 미디어의 운영 비중을 조정합니다." },
        ].map((step, index) => (
          <li key={step.title}><span>{index + 1}</span><h3>{step.title}</h3><p className={styles.stepDescription}>{step.description}</p></li>
        ))}</ol>
      </section>
      <section className={styles.section}>
        <SectionLabel>담당 PM 한 명 · 한 성과판</SectionLabel>
        <h2>창구도, 다음 실행을 정하는 기준도 하나로</h2>
        <p>담당 PM 한 명이 콘텐츠·후기·광고 일정을 맞춥니다. 한 성과판에서 유입·문의·예약을 확인하고 매달 다음 실행을 정합니다. 해외 마케팅을 함께 맡겨도 같은 창구에서 이어갑니다.</p>
      </section>
    </MarketingServicePage>
  );
}
