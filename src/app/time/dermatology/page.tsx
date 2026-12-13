import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildOpenGraph } from "@/lib/og";
import { clientLogos } from "@/data/clients";
import { countryDetail } from "@/data/countryDetail";
import { selectWorkShots } from "@/data/workShots";
import MarketingServicePage from "../_components/MarketingServicePage";
import CountryFlow from "@/components/proof/CountryFlow";
import DomesticProducts from "@/components/proof/DomesticProducts";
import WorkShotsGrid from "@/components/proof/WorkShotsGrid";
import MeasureBlock from "@/components/proof/MeasureBlock";
import ProofConsultation from "@/components/proof/ProofConsultation";
import styles from "@/components/proof/Proof.module.css";

const TITLE = "피부과 마케팅 — 국내·해외 환자 | 열정의시간";
const DESCRIPTION = "오벨·오아로·순수안·닥터스 피부과와 함께한 병원 홈페이지, 칼럼, 영상, 광고, 해외 환자 유치(대만·일본·영미권·중국). 2019년부터 병원 마케팅.";
const PATH = "/time/dermatology";
const countries = ["taiwan", "japan", "global", "china"] as const;

export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: `https://www.timeofpassion.com${PATH}` },
    openGraph: buildOpenGraph({
      title: TITLE, description: DESCRIPTION, siteName: "열정의시간", locale: "ko_KR", type: "website",
      images: [{ url: "/time/og-time-v2.jpg", width: 1200, height: 630, alt: "열정의시간 피부과 마케팅" }],
    }, PATH, await searchParams),
  };
}

export default function DermatologyPage() {
  const logos = clientLogos.filter(({ name, logo }) => logo && (name.includes("피부과") || name === "MELLOW"));
  return (
    <MarketingServicePage title="피부과 마케팅" description="피부과를 찾는 환자는 나라마다 다른 곳에서 찾고, 다른 곳에서 상담합니다. 국내와 해외를 한 팀이 같이 맡습니다." path={PATH} faq={[]} consultation={<ProofConsultation />}>
      <div className={styles.logos} aria-label="함께한 피부과">
        {logos.map(({ name, logo }) => <Image key={name} src={logo} alt={`${name} 로고`} width={160} height={64} sizes="160px" />)}
      </div>
      <section className={styles.section}>
        <h2>국내에서 하는 일</h2>
        <DomesticProducts />
      </section>
      <section className={styles.section}>
        <h2>해외에서 하는 일</h2>
        <div className={`${styles.products} ${styles.countryCards}`}>{countries.map((country) => (
          <Link key={country} href={`/time/${country}`} className={styles.product}>
            <h3>{countryDetail[country].name}</h3><CountryFlow country={country} />
          </Link>
        ))}</div>
      </section>
      <WorkShotsGrid title="실제 작업 화면" shots={selectWorkShots("auvel-ko", "auvel-zh-TW", "auvel-ja", "doctors-en", "doctors-zh-TW")} />
      <MeasureBlock />
    </MarketingServicePage>
  );
}
