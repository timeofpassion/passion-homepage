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
    `- [${TIME.name}](${TIME.url})`,
    `- [병원 AI 마케팅 시스템 구축](${BASE}/time/ai-marketing): 직접 마케팅하려는 병원을 위한 진단·구축·교육.`,
    `- [파씨오 CRM](${BASE}/time/passio-crm): 병원 마케팅 과업과 문의·예약·매출 흐름을 한 화면에서 확인.`,
    `- [병원 해외환자 유치·해외마케팅](${BASE}/time/overseas-marketing)`,
    `- [인플루언서 체험단·기자단](${BASE}/time/experience-group)`,
    `- [인플루언서 네트워크](${BASE}/time/influencers)`,
    `- [일본 인플루언서 마케팅](${BASE}/time/japan-influencer-marketing)`,
    `- [대만 인플루언서 마케팅](${BASE}/time/taiwan-influencer-marketing)`,
    `- [중국 왕홍 마케팅](${BASE}/time/wanghong-marketing)`,
    `- [포트폴리오](${BASE}/time/portfolio)`,
    `- [견적 의뢰](${BASE}/time/quote)`,
    `- [마케팅 인사이트](${BASE}/time/blog)`,
    "",
    "### 마케팅 인사이트 (블로그)",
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
