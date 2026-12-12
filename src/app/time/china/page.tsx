import CountryMarketingPage from "../_components/CountryMarketingPage";
import { serviceMetadata } from "../_components/MarketingServicePage";

const TITLE = "중국 병원 마케팅 — 샤오홍슈 · 더우인 · 왕홍";
const DESCRIPTION = "중국 병원 마케팅은 중문 홈페이지와 샤오홍슈·더우인·위챗, 체험단·왕홍, 샤오홍슈 광고를 연결해 병원 소개부터 상담까지 운영하는 서비스입니다. 중국어권 환자에게 진료 정보를 알리고 문의·예약 동선을 정리하려는 한국 병원에 필요합니다.";

export const metadata = serviceMetadata("병원 중국 마케팅 — 샤오홍슈 · 더우인 · 왕홍 통합 운영 | 열정의시간", DESCRIPTION, "/time/china", ["병원 중국 마케팅", "샤오홍슈", "더우인", "왕홍"]);

const FAQ = [
  { q: "샤오홍슈 계정은 병원 이름으로 여나요?", a: "병원 명의의 개설·인증을 우선 검토합니다. 한국 병원의 등록 자격과 필요한 서류, 표시할 수 있는 이름은 플랫폼 기준을 확인 후 안내합니다." },
  { q: "샤오홍슈·더우인에서 의료광고를 할 수 있나요?", a: "진료 내용과 게시 방식에 따라 한국의 의료광고 규정과 중국 현지 규정, 플랫폼 정책을 함께 검토합니다. 게시·광고 가능 범위와 필요한 절차는 확인 후 안내합니다." },
  { q: "중국 환자 상담은 어떤 말과 채널로 하나요?", a: "중국어 상담이 필요한 범위와 병원의 응대 인력을 먼저 확인합니다. 위챗 등 실제 사용할 채널, 상담 문구와 예약 전달 방식을 협의하고 대응 가능한 범위는 확인 후 안내합니다." },
  { q: "왕홍 섭외만 맡길 수도 있나요?", a: "왕홍 마케팅을 별도로 상담할 수 있습니다. 진료 내용과 콘텐츠 범위, 게시 채널을 먼저 확인하고 병원 소개와 문의 경로를 함께 점검합니다." },
];

export default function ChinaMarketingPage() {
  return <CountryMarketingPage country="china" title={TITLE} description={DESCRIPTION} faq={FAQ} />;
}
