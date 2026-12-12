import CountryMarketingPage from "../_components/CountryMarketingPage";
import { serviceMetadata } from "../_components/MarketingServicePage";

const TITLE = "대만 병원 마케팅 — LINE · 인스타 · 인플루언서";
const DESCRIPTION = "대만 병원 마케팅은 번체 홈페이지와 SNS·LINE 오피셜·구글 지도, 체험단·인플루언서, 메타 광고를 연결해 병원 소개부터 상담까지 운영하는 서비스입니다. 대만 환자에게 번체 진료 정보를 알리고 중국어 문의·예약 동선을 정리하려는 한국 병원에 필요합니다.";

export const metadata = serviceMetadata("병원 대만 마케팅 — LINE · 인스타 · 인플루언서 통합 운영 | 열정의시간", DESCRIPTION, "/time/taiwan", ["병원 대만 마케팅", "LINE", "인스타", "대만 인플루언서"]);

const FAQ = [
  { q: "대만 대상 콘텐츠는 간체를 그대로 써도 되나요?", a: "대만 환자를 위한 콘텐츠는 번체와 현지에서 쓰는 표현을 기준으로 준비합니다. 병원 진료명과 상담 안내도 같은 표현으로 맞춰 홈페이지와 SNS에 반영합니다." },
  { q: "한국 병원도 대만 대상 LINE 오피셜을 열 수 있나요?", a: "병원 사업자 정보와 운영 지역을 확인해 계정 개설·인증 조건을 검토합니다. 필요한 서류와 계정 설정 범위는 LINE의 현재 기준을 확인 후 안내합니다." },
  { q: "대만 인플루언서 콘텐츠에도 의료광고 검토가 필요한가요?", a: "진료 내용과 게시물의 표현, 광고 표시 방식을 검토합니다. 한국의 의료광고 규정과 대만 현지 규정, 플랫폼 정책에 따른 게시 가능 범위와 절차는 확인 후 안내합니다." },
  { q: "대만 환자 상담은 어떤 말로 하나요?", a: "번체 안내와 중국어 응대가 필요한 범위를 병원 담당자와 정합니다. LINE에서 받은 문의를 예약 담당자에게 전달하는 절차를 맞추고 실제 지원 범위는 확인 후 안내합니다." },
];

export default function TaiwanMarketingPage() {
  return <CountryMarketingPage country="taiwan" title={TITLE} description={DESCRIPTION} faq={FAQ} />;
}
