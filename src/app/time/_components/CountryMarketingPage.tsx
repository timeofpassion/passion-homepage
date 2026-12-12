import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import { countryMenus, type CountryId } from "@/data/nav";
import { tripleMedia } from "@/data/tripleMedia";
import MarketingServicePage from "./MarketingServicePage";
import MarketingConsultation from "./MarketingConsultation";
import styles from "./MarketingContent.module.css";

const AREAS: Record<CountryId, string[]> = {
  korea: ["대한민국"], china: ["중국"], japan: ["일본"],
  global: ["미국", "영국", "캐나다", "호주"], taiwan: ["대만"],
};

const STEPS = [
  { title: "진단", description: "현재 채널과 검색·문의·예약 흐름을 확인하고 우선순위를 정합니다." },
  { title: "세팅", description: "홈페이지·콘텐츠·지도·상담 채널과 광고가 같은 이야기로 연결되도록 정비합니다." },
  { title: "월 운영", description: "정한 전략에 따라 콘텐츠·채널·광고를 운영하고 유입과 문의 흐름을 점검합니다." },
  { title: "매달 성과판 보고", description: "성과판으로 결과를 보고하고 다음 달 미디어의 운영 비중을 조정합니다." },
];

type Props = Pick<ComponentProps<typeof MarketingServicePage>, "title" | "description" | "faq"> & {
  country: CountryId;
  intro?: ReactNode;
  children?: ReactNode;
};

export default function CountryMarketingPage({ country, title, description, faq, intro, children }: Props) {
  const { groups } = countryMenus.find(({ id }) => id === country)!;
  const { channels } = tripleMedia.find(({ id }) => id === country)!;
  return (
    <MarketingServicePage title={title} description={description} path={`/time/${country}`} faq={faq} areaServed={AREAS[country]} consultation={<MarketingConsultation />}>
      {intro}
      <section className={styles.section}>
        <SectionLabel>트리플 미디어 상품</SectionLabel>
        <h2>온드 · 언드 · 페이드를 함께 운영합니다</h2>
        <div className={styles.groups}>{groups.map((group) => (
          <Reveal key={group.id} className={styles.group}>
            <span id={group.id} />
            <h3>{group.label} 미디어</h3>
            <p className={styles.channels}>{channels[group.id]}</p>
            <div className={styles.products}>{group.items.map((item) => (
              <article key={item.href} className={styles.product}>
                <h4>{item.label}</h4>
                {item.description && <p>{item.description}</p>}
                {item.ready ? <Link href={item.href}>{item.label} 보기 →</Link> : <span className={styles.pending}>준비 중</span>}
              </article>
            ))}</div>
          </Reveal>
        ))}</div>
      </section>
      <section className={styles.section}>
        <SectionLabel>진행 순서</SectionLabel>
        <h2>진단 → 세팅 → 월 운영 → 매달 성과판 보고</h2>
        <ol className={`${styles.journey} ${styles.countryJourney}`}>{STEPS.map((step, index) => (
          <li key={step.title}><span>{index + 1}</span><h3>{step.title}</h3><p className={styles.stepDescription}>{step.description}</p></li>
        ))}</ol>
      </section>
      {children}
    </MarketingServicePage>
  );
}
