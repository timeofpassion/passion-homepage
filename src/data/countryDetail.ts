import type { CountryId } from "./nav";

type CountryDetail = {
  name: string;
  discovery: string;
  consultation: string;
  setup: string;
  monthly: string;
  showPrice: boolean;
};

export const countryDetail: Record<CountryId, CountryDetail> = {
  korea: {
    name: "국내", discovery: "네이버·인스타그램·유튜브", consultation: "카카오톡",
    setup: "홈페이지 · 지도·카카오 채널 정비 · 측정 설정",
    monthly: "블로그·칼럼 · 원장 영상 · 네이버·메타 광고 · 체험단", showPrice: false,
  },
  china: {
    name: "중국", discovery: "샤오홍슈·더우인", consultation: "위챗",
    setup: "중문 홈페이지 · 위챗 상담 창구 · 측정 설정",
    monthly: "샤오홍슈·더우인 운영 · 왕홍 · 샤오홍슈 광고", showPrice: false,
  },
  japan: {
    name: "일본", discovery: "인스타그램·X", consultation: "LINE",
    setup: "일본어 홈페이지 · LINE 상담 창구 · 측정 설정",
    monthly: "인스타·X·LINE 운영 · 인플루언서 · 광고", showPrice: false,
  },
  global: {
    name: "영미권", discovery: "구글·유튜브·인스타그램", consultation: "WhatsApp",
    setup: "검색 등록 · WhatsApp 상담 창구 · 영문 랜딩 · 채널 개설 · 측정 설정",
    monthly: "영어 칼럼 · 원장 영상 영어 현지화 · 쇼츠 · 유튜브·인스타·틱톡 운영 · 메타 광고 운영", showPrice: true,
  },
  taiwan: {
    name: "대만", discovery: "유튜브·인스타그램·페이스북", consultation: "LINE",
    setup: "검색 등록 · LINE 상담 창구 · 대만 랜딩 · 번체 채널 개설 · 디자인 · 측정 설정 · 번체 번역과 용어 검수",
    monthly: "번체 칼럼 · 숏폼(우리 기획 → 원내 촬영 → 우리 편집) · 유튜브·인스타·페이스북·스레드 운영 · 메타 광고 운영 · 인플루언서", showPrice: true,
  },
};

export const overseasStart = "해외는 국내 영상이 쌓이는 시작 3개월 차 전후부터 권합니다. 나라별로 따로 시작할 수 있습니다.";
export const overseasPrice = "월 400만 원부터 + 그 나라 환자 결제액의 5% (부가세 별도)";
