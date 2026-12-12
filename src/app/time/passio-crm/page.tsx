import SectionLabel from "@/components/SectionLabel";
import MarketingServicePage, { ServiceCards, serviceMetadata } from "../_components/MarketingServicePage";

const TITLE = "파씨오 CRM";
const DESCRIPTION = "병원 원장·실장이 로그인해 이번 달 마케팅 과업이 얼마나 진행됐고, 문의·예약·매출로 얼마나 이어졌는지 한 화면에서 보는 병원 CRM입니다.";
const PATH = "/time/passio-crm";

export const metadata = serviceMetadata("파씨오 CRM — 병원 CRM | 열정의시간", DESCRIPTION, PATH, ["병원 CRM", "병원 고객관리"]);

const FEATURES = [
  { title: "과업 현황", description: "이번 달 마케팅 과업이 얼마나 진행됐는지 확인합니다." },
  { title: "예약 장부", description: "예약 상태·일정·메모·예약금·환불·변경 이력을 확인합니다." },
  { title: "홈 대시보드", description: "문의·예약·매출 숫자를 한 화면에서 확인합니다." },
  { title: "병원별 데이터 분리", description: "병원별로 데이터를 분리해 다른 병원 자료는 보이지 않습니다." },
];

const FAQ = [
  { q: "파씨오 CRM은 누가 쓰나요?", a: "병원 원장·실장이 로그인해 이번 달 마케팅 과업과 문의·예약·매출 흐름을 확인하는 병원 CRM입니다." },
  { q: "우리 병원 자료가 안전한가요?", a: "병원별로 데이터를 분리하며, 다른 병원 자료는 보이지 않습니다." },
  { q: "AI 마케팅 시스템 구축과 어떤 관계인가요?", a: "파씨오 CRM은 병원에 맞춰 설치하는 AI 마케팅 환경에 포함됩니다. AI 마케팅 시스템 구축 안내에서 진단·구축·교육 흐름을 확인하세요.", href: "/time/ai-marketing" },
];

export default function PassioCrmPage() {
  return (
    <MarketingServicePage title={TITLE} description={DESCRIPTION} path={PATH} faq={FAQ}>
      <section>
        <SectionLabel>병원 CRM</SectionLabel>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", fontWeight: 900, marginBottom: 24 }}>병원 고객관리에 필요한 네 가지 기능</h2>
        <ServiceCards items={FEATURES} />
      </section>
      <section>
        <SectionLabel>PC · 모바일</SectionLabel>
        <h2 style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.3rem)", fontWeight: 900, marginBottom: 24 }}>파씨오 CRM 화면</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 24, alignItems: "start" }}>
          {[{ label: "PC 화면", ratio: "16 / 10", width: "100%" }, { label: "폰 화면", ratio: "9 / 16", width: "240px" }].map((screen) => (
            <figure key={screen.label} style={{ minWidth: 0 }}>
              <figcaption style={{ marginBottom: 12, color: "rgba(255,255,255,.7)" }}>{screen.label}</figcaption>
              <div style={{ width: screen.width, maxWidth: "100%", aspectRatio: screen.ratio, background: "#333", border: "1px solid #555", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, textAlign: "center", lineHeight: 1.8 }}>실제 화면 캡처 들어갈 자리</div>
            </figure>
          ))}
        </div>
      </section>
    </MarketingServicePage>
  );
}
