import CountryMarketingPage from "../_components/CountryMarketingPage";
import { serviceMetadata } from "../_components/MarketingServicePage";

const TITLE = "일본 병원 마케팅 — LINE · 인스타 · 인플루언서";
const DESCRIPTION = "일본 병원 마케팅은 일본어 홈페이지와 SNS·LINE 오피셜·구글 지도, 체험단·인플루언서, 메타 광고를 연결해 병원 소개부터 상담까지 운영하는 서비스입니다. 일본 환자가 이해할 진료 정보와 일본어 문의·예약 동선을 마련하려는 한국 병원에 필요합니다.";

export const metadata = serviceMetadata("병원 일본 마케팅 — LINE · 인스타 · 인플루언서 통합 운영 | 열정의시간", DESCRIPTION, "/time/japan", ["병원 일본 마케팅", "LINE", "인스타", "일본 인플루언서"]);

const FAQ = [
  { q: "LINE 오피셜은 한국 병원도 열 수 있나요?", a: "병원의 사업자 정보와 운영 지역을 바탕으로 계정 개설·인증 조건을 검토합니다. 한국 병원에 적용되는 자격과 준비 서류는 LINE의 현재 기준을 확인 후 안내합니다." },
  { q: "일본어 상담까지 맡길 수 있나요?", a: "일본어 응대가 필요한 시간과 문의 범위, 병원 내 전달 담당자를 먼저 정합니다. LINE 상담 문구와 예약 전달 절차를 협의하고 실제 지원 범위는 확인 후 안내합니다." },
  { q: "일본 대상 콘텐츠에도 의료광고 규정이 적용되나요?", a: "진료 정보와 인플루언서 게시물, 광고 소재의 표현을 검토합니다. 한국의 의료광고 규정과 일본 현지 규정, 플랫폼 정책에 따른 게시 가능 범위와 절차는 확인 후 안내합니다." },
  { q: "인플루언서 게시물과 병원 계정은 어떻게 연결하나요?", a: "게시물에서 소개할 진료 정보와 병원 계정의 안내를 맞춥니다. 방문자가 일본어 홈페이지나 LINE에서 문의할 수 있도록 동선을 정리합니다." },
];

export default function JapanMarketingPage() {
  return <CountryMarketingPage country="japan" title={TITLE} description={DESCRIPTION} faq={FAQ} />;
}
