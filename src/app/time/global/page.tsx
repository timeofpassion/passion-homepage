import CountryMarketingPage from "../_components/CountryMarketingPage";
import { serviceMetadata } from "../_components/MarketingServicePage";

const TITLE = "영미권 병원 마케팅 — 구글 · 유튜브 · 인스타";
const DESCRIPTION = "영미권 병원 마케팅은 영문 홈페이지와 유튜브·인스타·틱톡·구글 지도, 체험단·인플루언서, 메타 광고를 연결해 병원 소개부터 상담까지 운영하는 서비스입니다. 영어권 환자가 검색하고 문의할 수 있는 진료 정보와 예약 동선을 마련하려는 한국 병원에 필요합니다.";

export const metadata = serviceMetadata("병원 영미권 마케팅 — 구글 지도 · 유튜브 · 인스타 통합 운영 | 열정의시간", DESCRIPTION, "/time/global", ["병원 영미권 마케팅", "구글 지도", "유튜브", "인스타"]);

const FAQ = [
  { q: "한국 병원도 영문 구글 지도 정보를 관리할 수 있나요?", a: "병원의 기존 구글 비즈니스 프로필과 소유권, 영문 이름·주소·진료 시간을 먼저 확인합니다. 수정·인증 가능한 범위는 구글의 현재 기준을 확인 후 안내합니다." },
  { q: "영어 상담은 시차가 있어도 가능한가요?", a: "대상 지역의 시차와 병원 담당자의 응대 시간을 먼저 맞춥니다. 영어 안내 문구와 문의 접수·예약 전달 절차를 정하고 대응 가능한 시간과 지원 범위는 확인 후 안내합니다." },
  { q: "영미권 의료광고는 같은 소재를 써도 되나요?", a: "대상 국가와 진료 항목에 따라 한국의 의료광고 규정, 현지 규정과 플랫폼 정책을 함께 검토합니다. 국가별 게시 가능 표현과 광고 집행 조건은 확인 후 안내합니다." },
  { q: "영문 홈페이지와 SNS 중 무엇부터 준비하나요?", a: "현재 검색 결과와 영문 진료 정보, 문의 경로를 먼저 점검합니다. 방문자가 병원을 확인하고 상담할 수 있는 기반을 정리한 뒤 필요한 SNS와 광고의 운영 순서를 정합니다." },
];

export default function GlobalMarketingPage() {
  return <CountryMarketingPage country="global" title={TITLE} description={DESCRIPTION} faq={FAQ} />;
}
