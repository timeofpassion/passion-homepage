import { PEOPLE, TIME } from "@/data/identity";
import { loadPosts } from "@/lib/time-blog-source";

// llms.txt 관행(https://llmstxt.org)에 따라 정본 소개와 발행 글을 제공한다.
export const revalidate = 3600;

const BASE = "https://www.timeofpassion.com";

export async function GET() {
  const posts = await loadPosts();
  const [foundingYear, foundingMonth] = PEOPLE.foundingDate.split("-");
  const blogLines = posts.map((post) => {
    // 기존 글 원문은 유지하되, AI 인덱스에는 금지된 연차 문장을 싣지 않는다.
    const excerpt = post.excerpt
      .split(/(?<=[.!?])\s+/)
      .filter((sentence) => !/\d+\s*년(?:\s*이상|차)/u.test(sentence))
      .join(" ");
    return `- [${post.title}](${BASE}/time/blog/${post.slug}): ${excerpt}`;
  });

  const lines = [
    "# PASSION GROUP — 열정의시간 · 열정의사람들",
    "",
    `> ${TIME.oneLine} · ${PEOPLE.oneLine}`,
    "",
    `## ${TIME.name} (${TIME.nameEn})`,
    "",
    `> ${TIME.short}`,
    "",
    TIME.long.join("\n\n"),
    "",
    "### 기본 정보",
    `- 이름: ${TIME.name} (${TIME.nameEn})`,
    `- 업종: ${TIME.industry}`,
    `- 설립: ${TIME.foundingYear}년. 병원 마케팅은 ${TIME.marketingSince}년부터`,
    `- 주소: ${TIME.address.full}`,
    `- 전화: ${TIME.tel}`,
    `- 홈페이지: ${TIME.url}`,
    `- 상담: [카카오톡 채널](${TIME.kakaoChannel})`,
    `- 자격: 외국인환자 유치업 등록 업체 (${TIME.license.value})`,
    "",
    "### 서비스",
    ...TIME.services.map((service, i) => `${i + 1}. ${service}`),
    "",
    "### 나라별 상담 채널",
    ...TIME.overseasChannels.map((channel) => `- ${channel}`),
    "",
    "### 주요 페이지",
    `- [트리플 미디어 — 열정의시간이 일하는 방식](${BASE}/time/triple-media)`,
    `- [국내 병원 마케팅](${BASE}/time/korea)`,
    `- [중국 병원 마케팅 — 샤오홍슈 · 더우인 · 왕홍](${BASE}/time/china)`,
    `- [일본 병원 마케팅 — LINE · 인스타 · 인플루언서](${BASE}/time/japan)`,
    `- [영미권 병원 마케팅 — 구글 · 유튜브 · 인스타](${BASE}/time/global)`,
    `- [대만 병원 마케팅 — LINE · 인스타 · 인플루언서](${BASE}/time/taiwan)`,
    `- [병원 홈페이지 제작](${BASE}/time/korea/homepage): 반응형 제작·유지보수·검색 등록과 나라별 상담 단추 연결.`,
    `- [병원 블로그 · 칼럼 마케팅](${BASE}/time/korea/blog): 원장 영상 기반 원고와 홈페이지 칼럼 연동, 검색 색인 정비.`,
    `- [병원 유튜브 · 숏폼 · SNS 운영](${BASE}/time/korea/video): 인터뷰 풀 영상·파생 쇼츠·기획 쇼츠와 채널별 업로드.`,
    `- [네이버 플레이스 · 구글맵 · 카카오맵 · 카카오 채널 관리](${BASE}/time/korea/map): 지도 정보와 진료 시간 정비, 상담 연결.`,
    `- [병원 네이버 광고 대행](${BASE}/time/korea/naver-ads): 파워링크·플레이스 광고와 매일 지면 점검.`,
    `- [병원 메타 광고](${BASE}/time/korea/meta-ads): 인스타·페이스북 소재·랜딩·운영과 광고 전 의료광고 심의 준비.`,
    `- [${TIME.name}](${TIME.url})`,
    `- [병원 CRM — 파씨오 CRM](${BASE}/time/passio-crm): 병원 마케팅 과업과 문의·예약·매출 흐름을 한 화면에서 확인. 직접 마케팅하려는 병원을 위한 진단·구축·교육.`,
    `- [병원 해외환자 유치·해외마케팅](${BASE}/time/overseas-marketing)`,
    `- [인플루언서 체험단·기자단](${BASE}/time/experience-group)`,
    `- [인플루언서 네트워크](${BASE}/time/influencers)`,
    `- [일본 인플루언서 마케팅](${BASE}/time/japan-influencer-marketing)`,
    `- [대만 인플루언서 마케팅](${BASE}/time/taiwan-influencer-marketing)`,
    `- [중국 왕홍 마케팅](${BASE}/time/wanghong-marketing)`,
    `- [포트폴리오](${BASE}/time/portfolio)`,
    `- [견적 의뢰](${BASE}/time/quote)`,
    `- [칼럼](${BASE}/time/blog)`,
    "",
    "### 칼럼 (블로그)",
    ...blogLines,
    "",
    `## ${PEOPLE.name} (${PEOPLE.nameEn})`,
    "",
    `> ${PEOPLE.short}`,
    "",
    PEOPLE.long.join("\n\n"),
    "",
    "### 기본 정보",
    `- 이름: ${PEOPLE.legalName} (${PEOPLE.nameEn})`,
    `- 업종: ${PEOPLE.industry}`,
    `- 설립: ${foundingYear}년 ${Number(foundingMonth)}월`,
    `- 홈페이지: ${PEOPLE.url}`,
    `- 글로잇: ${PEOPLE.gloitUrl}`,
    "",
    "### 서비스",
    ...PEOPLE.services.map((service, i) => `${i + 1}. ${service}`),
    "",
    "## 주요 키워드",
    TIME.keywords.join(", "),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
