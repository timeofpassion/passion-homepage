import Link from "next/link";
import SectionLabel from "@/components/SectionLabel";
import MarketingServicePage, { ServiceCards, serviceMetadata } from "../_components/MarketingServicePage";

const TITLE = "병원 AI 마케팅 시스템 구축";
const DESCRIPTION = "대행에 맡기기보다 원장·실장이 직접 마케팅하고 싶은 병원을 위한 병원 AI 마케팅 시스템 구축입니다. 진단·구축·교육을 통해 병원이 직접 고치고 운영하도록 돕습니다.";
const PATH = "/time/ai-marketing";

export const metadata = serviceMetadata(`${TITLE} | 열정의시간`, DESCRIPTION, PATH, ["병원 AI 마케팅", "AI 마케팅", "CRM 마케팅", "마케팅 자동화"]);

const STEPS = [
  { title: "1. 진단", description: "지금 운영하는 채널과 문의 흐름을 점검합니다." },
  { title: "2. 구축", description: "파씨오 CRM과 업무·콘텐츠·광고·고객 응대를 한곳에서 하는 AI 마케팅 환경을 병원에 맞춰 설치합니다." },
  { title: "3. 교육", description: "병원이 시스템을 직접 고치고 운영할 수 있도록 교육합니다." },
];

const FAQ = [
  { q: "마케팅 직원 없이도 할 수 있나요?", a: "원장·실장이 직접 마케팅하고 싶은 병원을 위한 구축입니다. 채널과 문의 흐름을 먼저 진단하고, 병원이 직접 운영할 부분에 맞춰 시스템을 설치하고 교육합니다." },
  { q: "기존 마케팅 대행과 무엇이 다른가요?", a: "열정의시간 팀이 마케팅을 운영하는 대행과 달리, 병원이 직접 고치고 운영할 수 있도록 AI 마케팅 환경을 설치하고 교육합니다. 국내·해외 운영을 맡기면서 직접 할 부분만 시스템으로 넘길 수도 있습니다." },
  { q: "어떤 병원에 맞나요?", a: "대행에 맡기기보다 원장·실장이 직접 마케팅하고 싶은 병원에 맞습니다. 업무·콘텐츠·광고·고객 응대를 한곳에서 하는 환경을 병원에 맞춰 구축합니다." },
  { q: "구축 기간은 얼마나 걸리나요?", a: "현재 채널과 문의 흐름을 진단한 뒤, 병원에 맞는 설치·교육 범위에 따라 기간을 안내합니다." },
  { q: "해외 마케팅도 할 수 있나요?", a: "열정의시간은 국내와 중국·대만·일본·영미권 병원 마케팅을 한 팀이 운영합니다. 국내·해외 운영은 팀이 계속 맡고, 병원이 직접 할 부분만 시스템으로 넘길 수 있습니다." },
];

export default function AiMarketingPage() {
  return (
    <MarketingServicePage title={TITLE} description={DESCRIPTION} path={PATH} faq={FAQ}>
      <section>
        <SectionLabel>진단 → 구축 → 교육</SectionLabel>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", fontWeight: 900, marginBottom: 24 }}>병원이 직접 운영하는 세 단계</h2>
        <ServiceCards items={STEPS} />
      </section>
      <section style={{ maxWidth: 780, lineHeight: 1.8 }}>
        <SectionLabel>구축 비용</SectionLabel>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", fontWeight: 900, marginBottom: 16 }}>설치·교육(1회) + 월 구독 + 필요한 기능 추가</h2>
        <p style={{ color: "rgba(255,255,255,.7)" }}>CRM 마케팅과 마케팅 자동화에 필요한 기능을 병원에 맞춰 구성합니다.</p>
      </section>
      <section style={{ maxWidth: 780, lineHeight: 1.8 }}>
        <SectionLabel>운영과 시스템의 연결</SectionLabel>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", fontWeight: 900, marginBottom: 16 }}>직접 할 부분부터 시작하세요</h2>
        <p style={{ color: "rgba(255,255,255,.7)" }}>국내·해외 운영은 열정의시간 팀이 계속 맡고, 직접 할 부분만 시스템으로 넘길 수 있습니다. <Link href="/time/passio-crm" style={{ color: "#E63329", textDecoration: "underline" }}>파씨오 CRM</Link>에서 마케팅 과업과 문의·예약·매출 흐름을 확인할 수 있습니다.</p>
      </section>
    </MarketingServicePage>
  );
}
