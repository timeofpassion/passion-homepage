// 정본 = passion-vault/01_열정의그룹/자사마케팅/자사소개-정본.md (2026-12-10 대표 확정). 문장을 바꾸려면 정본을 먼저 고치고 여기를 글자 그대로 맞춘다. 연차 표현은 TIME.since 한 줄만 쓴다(그 밖의 연차·경력 햇수 표현 금지).
export const TIME = {
  name: "열정의시간", nameEn: "Time of Passion",
  oneLine: "병원 전문 국내·해외 마케팅 회사, 열정의시간",
  short: "병원 전문 마케팅 회사입니다. 국내 병원 마케팅, 중국·일본·대만·영미권 해외환자 유치 마케팅, 병원 마케팅 컨설팅·교육을 합니다. 2019년부터 병원 마케팅을 해 왔고, 외국인환자 유치업 등록 업체입니다.",
  long: [
    "열정의시간은 병원 전문 마케팅 회사입니다. 2019년부터 병원 마케팅을 해 왔고, 2023년에 지금의 회사를 세웠습니다.",
    "국내에서는 네이버 블로그·플레이스·검색광고·영상·SNS와 AI 검색 노출을 한 팀에서 운영합니다.",
    "해외에서는 나라마다 손님이 쓰는 채널로 상담까지 잇습니다. 중국은 샤오홍슈·더우인에서 위챗, 일본은 인스타그램·X에서 LINE, 대만은 페이스북·인스타그램·유튜브에서 LINE, 영미권은 구글·유튜브·인스타그램에서 상담으로 연결합니다. 국내·해외 인플루언서와 체험단도 직접 섭외해 운영합니다.",
    "병원 마케팅 컨설팅과 교육도 합니다. 개원 준비, 마케팅 진단, 병원 실무자 교육이 여기에 들어갑니다.",
    "외국인환자 유치업 등록 업체입니다(A-2025-01-02-06178호).",
  ],
  since: "2019년부터 병원 마케팅 · 2023년 설립",
  // 긴 소개 셋째 문단을 나라별로 나눈 것(화면 카드·llms.txt 공용)
  overseasChannels: [
    "중국 — 샤오홍슈·더우인 → 위챗",
    "일본 — 인스타그램·X → LINE",
    "대만 — 페이스북·인스타그램·유튜브 → LINE",
    "영미권 — 구글·유튜브·인스타그램 → 상담",
  ],
  services: [
    "국내 병원 마케팅 (블로그·플레이스·검색광고·영상·SNS)",
    "해외환자 유치 마케팅 (중국·일본·대만·영미권)",
    "인플루언서·체험단 (국내·해외)",
    "AI 검색 노출 (챗GPT·제미나이·네이버 AI 답변)",
    "병원 마케팅 컨설팅·교육",
  ],
  keywords: ["병원 마케팅", "병원 마케팅 대행사", "해외환자 유치", "외국인환자 유치", "의료관광 마케팅", "샤오홍슈 마케팅", "대만 마케팅", "일본 마케팅", "병원 체험단", "병원 마케팅 컨설팅"],
  industry: "마케팅 대행사 · 병원 마케팅",
  foundingYear: "2023", marketingSince: "2019",
  address: { full: "서울특별시 강남구 압구정로10길 30-12, 2층 (신사동)", street: "압구정로10길 30-12, 2층", locality: "강남구", region: "서울특별시", country: "KR" },
  tel: "010-5208-9152", telIntl: "+82-10-5208-9152", email: "ceo@timeofpassion.com",
  url: "https://www.timeofpassion.com/time",
  kakaoChannel: "https://pf.kakao.com/_RgYcxj", kakaoChat: "https://pf.kakao.com/_RgYcxj/chat",
  license: { name: "외국인환자 유치업 등록번호", value: "A-2025-01-02-06178호" },
  sameAs: [
    "https://pf.kakao.com/_RgYcxj",
    "https://www.instagram.com/marketing__passion/",
    "https://www.threads.com/@marketing__passion",
    "https://www.youtube.com/@marketingofpassion",
    "https://blog.naver.com/passionmarketing",
    "https://map.naver.com/p/entry/place/2088735618",
    "https://place.map.kakao.com/1618984238",
  ],
} as const;

export const PEOPLE = {
  name: "열정의사람들", nameEn: "Passion People", legalName: "주식회사 열정의사람들",
  oneLine: "AI 마케팅 인트라넷을 만드는 IT 회사, 열정의사람들",
  short: "AI 마케팅 인트라넷을 구축·개발하는 IT 회사입니다. 마케팅 회사와 병원이 업무·콘텐츠·고객 응대를 한곳에서 하는 인트라넷을 만들고, 해외 손님 유치 플랫폼 글로잇을 운영합니다.",
  long: [
    "열정의사람들은 AI 마케팅 인트라넷을 구축·개발하는 IT 회사입니다.",
    "마케팅 회사와 병원이 업무 관리, 콘텐츠 제작, 고객 응대, 성과 측정을 한곳에서 하도록 회사에 맞춘 인트라넷을 만듭니다. 진단부터 구축, 사용 교육까지 함께 진행합니다.",
    "해외 손님 유치 플랫폼 글로잇(GLOIT)도 운영합니다. 매장과 브랜드가 이미지·영상 제작, 나라별 채널 글쓰기, 다국어 응대·통역을 한곳에서 직접 할 수 있습니다.",
  ],
  services: ["AI 마케팅 인트라넷 구축·개발", "AI 마케팅 환경 진단·교육", "글로잇 — 해외 손님 유치 플랫폼"],
  industry: "소프트웨어 회사 · IT 개발",
  foundingDate: "2026-06",
  url: "https://www.timeofpassion.com/people",
  gloitUrl: "https://gloit.co.kr",
} as const;
