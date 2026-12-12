import { mediaTypes } from "./tripleMedia";
import type { MediaKind } from "./tripleMedia";

export type NavLink = { label: string; href: string; ready: boolean; description?: string };
export type NavGroup = { id: MediaKind; label: string; items: NavLink[] };
export type NavItem = NavLink & { groups?: NavGroup[]; items?: NavLink[]; action?: "diagnosis" | "quote" };

const products: Record<MediaKind, NavLink[]> = {
  owned: [
    { label: "병원 홈페이지 제작", href: "/time/korea/homepage", ready: false, description: "제작 · 유지보수 · 검색 등록" },
    { label: "블로그·칼럼", href: "/time/korea/blog", ready: false, description: "블로그 원고와 홈페이지 칼럼, 검색 색인까지" },
    { label: "영상·SNS 운영", href: "/time/korea/video", ready: false, description: "원장 인터뷰 영상 · 쇼츠 · 유튜브 · 인스타 · 페이스북 · 틱톡" },
    { label: "지도·카카오 채널", href: "/time/korea/map", ready: false, description: "네이버 플레이스 · 구글맵 · 카카오맵 · 카카오 채널 정비" },
  ],
  earned: [
    { label: "체험단·기자단", href: "/time/experience-group", ready: true, description: "블로그 · 인스타 체험단과 기자단" },
    { label: "인플루언서", href: "/time/influencers", ready: true, description: "국내 인플루언서 섭외" },
  ],
  paid: [
    { label: "네이버 광고", href: "/time/korea/naver-ads", ready: false, description: "파워링크 · 플레이스 광고 매일 점검" },
    { label: "메타 광고", href: "/time/korea/meta-ads", ready: false, description: "랜딩 · 소재 · 운영, 광고 전 의료광고 심의" },
  ],
};

export const koreaServiceGroups: NavGroup[] = mediaTypes.map(({ id, label }) => ({ id, label, items: products[id] }));

export const navItems: NavItem[] = [
  { label: "국내 마케팅", href: "/time/korea", ready: true, groups: koreaServiceGroups,
    items: [{ label: "국내 마케팅 전체", href: "/time/korea", ready: true }] },
  { label: "해외 마케팅", href: "/time/overseas-marketing", ready: true, items: [
    { label: "해외 마케팅 전체", href: "/time/overseas-marketing", ready: true },
    { label: "중국", href: "/time/china", ready: false },
    { label: "일본", href: "/time/japan", ready: false },
    { label: "대만", href: "/time/taiwan", ready: false },
    { label: "영미권", href: "/time/global", ready: false },
  ] },
  { label: "AI 마케팅 구축", href: "/time/ai-marketing", ready: true, items: [
    { label: "AI 마케팅 시스템 구축", href: "/time/ai-marketing", ready: true },
    { label: "파씨오 CRM", href: "/time/passio-crm", ready: true },
  ] },
  { label: "트리플 미디어", href: "/time/triple-media", ready: true },
  { label: "사례", href: "/time/portfolio", ready: true },
  { label: "인사이트", href: "/time/blog", ready: true },
  { label: "무료 진단", href: "/time/diagnosis", ready: true, action: "diagnosis" },
  { label: "견적 의뢰", href: "/time/quote", ready: true, action: "quote" },
];
