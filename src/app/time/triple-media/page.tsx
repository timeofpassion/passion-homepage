import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import TripleMediaTable from "@/components/TripleMediaTable";
import { mediaTypes } from "@/data/tripleMedia";
import MarketingServicePage, { ServiceCards, serviceMetadata } from "../_components/MarketingServicePage";
import MarketingConsultation from "../_components/MarketingConsultation";
import styles from "../_components/MarketingContent.module.css";

const TITLE = "트리플 미디어 — 열정의시간이 일하는 방식";
const DESCRIPTION = "온드 미디어·언드 미디어·페이드 미디어를 나라마다 한 팀 · 한 전략 · 한 성과판으로 통합 운영하는 병원 마케팅입니다.";
const PATH = "/time/triple-media";

export const metadata = serviceMetadata("트리플 미디어(온드·언드·페이드)로 하는 병원 마케팅 | 열정의시간", DESCRIPTION, PATH, ["트리플 미디어", "온드 미디어", "언드 미디어", "페이드 미디어", "병원 마케팅"]);

const FAQ = [
  { q: "트리플 미디어가 뭔가요?", a: "병원이 직접 운영하는 온드 미디어, 제3자의 경험과 후기를 전하는 언드 미디어, 유료 광고인 페이드 미디어를 함께 운영하는 방식입니다. 열정의시간은 세 미디어를 한 전략으로 연결합니다." },
  { q: "온드 미디어는 무엇을 하나요?", a: "홈페이지·블로그·SNS·지도·상담 채널 등 병원이 직접 운영하는 채널을 정비하고 콘텐츠를 쌓습니다. 검색이나 후기, 광고로 들어온 사람이 병원을 이해하고 문의할 수 있게 합니다." },
  { q: "언드 미디어는 광고와 무엇이 다른가요?", a: "언드 미디어는 체험단·기자단·인플루언서처럼 제3자가 전하는 경험과 후기이고, 페이드 미디어는 광고비를 내고 노출하는 방식입니다. 협찬이 있는 후기에는 그 관계를 표시하며, 의료광고에 해당하는 내용은 관련 기준을 함께 확인합니다." },
  { q: "해외도 같은 방식인가요?", a: "중국·일본·대만·영미권도 온드·언드·페이드를 연결합니다. 나라별로 쓰는 채널과 표현을 맞추고, 국내·해외 병원 마케팅을 한 팀이 한 성과판에서 운영합니다." },
  { q: "일부만 맡길 수 있나요?", a: "가능합니다. 현재 운영 중인 채널을 진단한 뒤 필요한 미디어나 상품부터 맡길 수 있습니다. 병원이 직접 하려는 부분에는 AI 마케팅 시스템을 구축합니다." },
];

export default function TripleMediaPage() {
  return (
    <MarketingServicePage title={TITLE} description={DESCRIPTION} path={PATH} faq={FAQ} schemaType="WebPage" consultation={<MarketingConsultation />}>
      <section className={styles.section}>
        <SectionLabel>트리플 미디어란</SectionLabel>
        <h2>직접 운영하는 채널 · 제3자의 후기 · 유료 광고</h2>
        <ServiceCards items={mediaTypes.map((media) => ({ title: `${media.label} 미디어`, description: media.definition }))} />
      </section>
      <section className={styles.section}>
        <SectionLabel>왜 셋을 같이 하나</SectionLabel>
        <h2>검색 · 후기 · 광고가 서로를 밀어 줍니다</h2>
        <ServiceCards items={[
          { title: "광고만 하면", description: "광고를 끄는 순간 문의가 끊길 수 있습니다. 검색할 콘텐츠와 병원 채널을 함께 쌓습니다." },
          { title: "후기만 있으면", description: "관심을 받아 줄 홈페이지·채널이 없으면 문의로 이어지기 어렵습니다. 후기에서 병원 채널과 상담으로 길을 잇습니다." },
          { title: "콘텐츠만 하면", description: "콘텐츠가 쌓이고 발견되기까지는 시간이 걸립니다. 후기와 광고를 연결해 필요한 사람에게 닿게 합니다." },
        ]} />
        <p style={{ marginTop: 24 }}>셋이 같은 이야기를 할 때 검색 · 후기 · 광고가 서로를 밀어 줍니다.</p>
      </section>
      <section className={styles.section}>
        <SectionLabel>나라별 채널</SectionLabel>
        <h2>같은 전략을, 나라에 맞는 채널로</h2>
        <Reveal><TripleMediaTable /></Reveal>
      </section>
      <section className={styles.section}>
        <SectionLabel>운영 방식</SectionLabel>
        <h2>한 PM · 한 성과판 · 매달 비중 조정</h2>
        <ServiceCards items={[
          { title: "한 PM", description: "담당 PM 한 명이 국내·해외 병원 마케팅의 창구가 되어 세 미디어의 일정과 메시지를 맞춥니다." },
          { title: "한 성과판", description: "채널별 유입·문의·예약 흐름을 같은 성과판에서 확인하고 다음 실행을 정합니다." },
          { title: "매달 숫자로 조정", description: "매달 성과판을 보고 온드·언드·페이드에 투입하는 예산과 운영 비중을 숫자로 조정합니다." },
        ]} />
      </section>
    </MarketingServicePage>
  );
}
