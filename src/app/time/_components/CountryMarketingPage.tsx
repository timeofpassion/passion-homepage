import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { countryMenus, type CountryId } from "@/data/nav";
import { tripleMedia } from "@/data/tripleMedia";
import MarketingServicePage from "./MarketingServicePage";
import WorkShotsGrid from "@/components/proof/WorkShotsGrid";
import ProofConsultation from "@/components/proof/ProofConsultation";
import CountryFlow from "@/components/proof/CountryFlow";
import DomesticProducts from "@/components/proof/DomesticProducts";
import { countryDetail, overseasStart, overseasPrice } from "@/data/countryDetail";
import proof from "@/components/proof/Proof.module.css";
import styles from "./MarketingContent.module.css";

const AREAS: Record<CountryId, string[]> = {
  korea: ["대한민국"], china: ["중국"], japan: ["일본"],
  global: ["미국", "영국", "캐나다", "호주"], taiwan: ["대만"],
};

type Props = Pick<ComponentProps<typeof MarketingServicePage>, "title" | "description" | "faq"> & {
  country: CountryId;
  intro?: ReactNode;
  children?: ReactNode;
};

export default function CountryMarketingPage({ country, title, description, faq, intro, children }: Props) {
  const detail = countryDetail[country];
  const { groups } = countryMenus.find(({ id }) => id === country)!;
  const { channels } = tripleMedia.find(({ id }) => id === country)!;
  return (
    <MarketingServicePage title={title} description={description} path={`/time/${country}`} faq={faq} areaServed={AREAS[country]} consultation={<ProofConsultation country={country} />}>
      <section className={proof.section}>
        <h2>찾는 곳 → 상담하는 곳</h2>
        <CountryFlow country={country} />
      </section>
      <WorkShotsGrid country={country} title={`${detail.name} 환자가 보는 화면`} />
      {intro}
      <section className={styles.section}>
        <h2>온드 · 언드 · 페이드를 함께 운영합니다</h2>
        <div className={styles.groups}>{groups.map((group) => (
          <Reveal key={group.id} className={styles.group}>
            <span id={group.id} />
            <h3>{group.label} 미디어</h3>
            <p className={styles.channels}>{channels[group.id]}</p>
            {country === "korea" && group.id !== "earned" ? <DomesticProducts media={group.id} /> : <div className={styles.products}>{group.items.map((item) => (
              <article key={item.href} className={styles.product}>
                <h4>{item.label}</h4>
                {item.description && <p>{item.description}</p>}
                {item.ready ? <Link href={item.href}>{item.label} 보기 →</Link> : <span className={styles.pending}>준비 중</span>}
              </article>
            ))}</div>}
          </Reveal>
        ))}</div>
      </section>
      <section className={proof.section}>
        <h2>시작하는 순서</h2>
        <div className={proof.start}>
          <div><h3>세팅(1회)</h3><p>{detail.setup}</p></div>
          <span className={proof.arrow} aria-hidden="true">→</span>
          <div><h3>월 운영</h3><p>{detail.monthly}</p></div>
        </div>
        {country !== "korea" && <p className={proof.note}>{overseasStart}</p>}
        {country !== "korea" && <p className={proof.price}>{detail.showPrice ? overseasPrice : "상담 후 견적"}</p>}
      </section>
      {children}
    </MarketingServicePage>
  );
}
