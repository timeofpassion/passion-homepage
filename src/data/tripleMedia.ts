export const mediaTypes = [
  { id: "owned", label: "온드", definition: "병원이 직접 운영하는 채널입니다. 홈페이지·블로그·SNS가 여기에 속합니다." },
  { id: "earned", label: "언드", definition: "제3자의 경험과 후기로 병원을 알리는 미디어입니다. 체험단·기자단·인플루언서가 여기에 속합니다." },
  { id: "paid", label: "페이드", definition: "광고비를 내고 노출하는 미디어입니다. 네이버 광고·메타 광고가 여기에 속합니다." },
] as const;

export type MediaKind = (typeof mediaTypes)[number]["id"];
export type CountryMedia = { id: string; label: string; channels: Record<MediaKind, string> };

// 메인·트리플 미디어·나라 페이지가 함께 쓰는 나라별 채널 정본.
export const tripleMedia: CountryMedia[] = [
  { id: "korea", label: "국내", channels: {
    owned: "홈페이지 · 블로그 · 유튜브 · 인스타그램 · 페이스북 · 틱톡 · 네이버 플레이스 · 구글맵 · 카카오맵 · 카카오 채널",
    earned: "체험단 · 기자단 · 인플루언서", paid: "네이버 광고 · 메타 광고",
  } },
  { id: "china", label: "중국", channels: {
    owned: "홈페이지 · 샤오홍슈 · 더우인 · 위챗", earned: "체험단 · 왕홍", paid: "샤오홍슈 광고",
  } },
  { id: "japan", label: "일본", channels: {
    owned: "홈페이지 · 인스타그램 · X · 유튜브 · LINE 오피셜 · 스레드 · 구글 지도",
    earned: "체험단 · 인플루언서", paid: "메타 광고",
  } },
  { id: "taiwan", label: "대만", channels: {
    owned: "홈페이지 · 인스타그램 · 페이스북 · 스레드 · LINE 오피셜 · 구글 지도",
    earned: "체험단 · 인플루언서", paid: "메타 광고",
  } },
  { id: "global", label: "영미권", channels: {
    owned: "홈페이지 · 유튜브 · 인스타그램 · 틱톡 · 구글 지도",
    earned: "체험단 · 인플루언서", paid: "메타 광고",
  } },
];
