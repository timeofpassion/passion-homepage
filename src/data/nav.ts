import { mediaTypes } from "./tripleMedia";
import type { MediaKind } from "./tripleMedia";

export type NavLink = { label: string; href: string; ready: boolean; description?: string };
export type NavGroup = { id: MediaKind; label: string; items: NavLink[] };
export type NavItem = NavLink & { groups?: NavGroup[]; items?: NavLink[] };
export type CountryId = "korea" | "china" | "japan" | "global" | "taiwan";

function serviceGroups(items: Record<MediaKind, NavLink[]>): NavGroup[] {
  return mediaTypes.map(({ id, label }) => ({ id, label, items: items[id] }));
}

function pendingProducts(country: CountryId, items: [string, string][]): NavLink[] {
  return items.map(([label, slug]) => ({ label, href: `/time/${country}/${slug}`, ready: false }));
}

const products: Record<MediaKind, NavLink[]> = {
  owned: [
    { label: "병원 홈페이지 제작", href: "/time/korea/homepage", ready: true, description: "제작 · 유지보수 · 검색 등록" },
    { label: "블로그·칼럼", href: "/time/korea/blog", ready: true, description: "블로그 원고와 홈페이지 칼럼, 검색 색인까지" },
    { label: "영상·SNS 운영", href: "/time/korea/video", ready: true, description: "원장 인터뷰 영상 · 쇼츠 · 유튜브 · 인스타 · 페이스북 · 틱톡" },
    { label: "지도·카카오 채널", href: "/time/korea/map", ready: true, description: "네이버 플레이스 · 구글맵 · 카카오맵 · 카카오 채널 정비" },
  ],
  earned: [
    { label: "체험단·기자단", href: "/time/experience-group", ready: true, description: "블로그 · 인스타 체험단과 기자단" },
    { label: "인플루언서", href: "/time/influencers", ready: true, description: "국내 인플루언서 섭외" },
  ],
  paid: [
    { label: "네이버 광고", href: "/time/korea/naver-ads", ready: true, description: "파워링크 · 플레이스 광고 매일 점검" },
    { label: "메타 광고", href: "/time/korea/meta-ads", ready: true, description: "랜딩 · 소재 · 운영, 광고 전 의료광고 심의" },
  ],
};

export const koreaServiceGroups = serviceGroups(products);

export const chinaServiceGroups = serviceGroups({
  owned: pendingProducts("china", [["중문 홈페이지", "homepage"], ["샤오홍슈 운영", "xiaohongshu"], ["더우인 운영", "douyin"], ["위챗 공식계정", "wechat"]]),
  earned: [...pendingProducts("china", [["체험단", "experience-group"]]), { label: "왕홍", href: "/time/wanghong-marketing", ready: true }],
  paid: pendingProducts("china", [["샤오홍슈 광고", "xiaohongshu-ads"]]),
});

export const japanServiceGroups = serviceGroups({
  owned: pendingProducts("japan", [["일본어 홈페이지", "homepage"], ["SNS 운영(인스타 · X · 스레드 · 유튜브)", "sns"], ["LINE 오피셜", "line"], ["구글 지도", "map"]]),
  earned: [...pendingProducts("japan", [["체험단", "experience-group"]]), { label: "인플루언서", href: "/time/japan-influencer-marketing", ready: true }],
  paid: pendingProducts("japan", [["메타 광고", "meta-ads"]]),
});

export const globalServiceGroups = serviceGroups({
  owned: pendingProducts("global", [["영문 홈페이지", "homepage"], ["SNS 운영(유튜브 · 인스타 · 틱톡)", "sns"], ["구글 지도", "map"]]),
  earned: pendingProducts("global", [["체험단", "experience-group"], ["인플루언서", "influencer"]]),
  paid: pendingProducts("global", [["메타 광고", "meta-ads"]]),
});

export const taiwanServiceGroups = serviceGroups({
  owned: pendingProducts("taiwan", [["번체 홈페이지", "homepage"], ["SNS 운영(인스타 · 페이스북 · 스레드)", "sns"], ["LINE 오피셜", "line"], ["구글 지도", "map"]]),
  earned: [...pendingProducts("taiwan", [["체험단", "experience-group"]]), { label: "인플루언서", href: "/time/taiwan-influencer-marketing", ready: true }],
  paid: pendingProducts("taiwan", [["메타 광고", "meta-ads"]]),
});

export const countryMenus: { id: CountryId; label: string; groups: NavGroup[] }[] = [
  { id: "korea", label: "국내", groups: koreaServiceGroups },
  { id: "china", label: "중국", groups: chinaServiceGroups },
  { id: "japan", label: "일본", groups: japanServiceGroups },
  { id: "global", label: "영미권", groups: globalServiceGroups },
  { id: "taiwan", label: "대만", groups: taiwanServiceGroups },
];

export const navItems: NavItem[] = [
  { label: "HOME", href: "/time", ready: true },
  ...countryMenus.map(({ id, label, groups }) => ({
    label: `${label} 마케팅`, href: `/time/${id}`, ready: true, groups,
    items: [{ label: `${label} 마케팅 전체`, href: `/time/${id}`, ready: true }],
  })),
  { label: "파씨오 CRM", href: "/time/passio-crm", ready: true },
  { label: "칼럼", href: "/time/blog", ready: true },
];
