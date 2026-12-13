import type { MetadataRoute } from "next";
import { loadPosts } from "@/lib/time-blog-source";

export const revalidate = 3600;

// page.tsx·같은 폴더 layout·주요 데이터 파일의 마지막 Git 수정일. 쪽을 고치면 이 날짜도 같이 고친다.
const LASTMOD: Record<string, string> = {
  "/": "2026-12-10",
  "/time": "2026-12-13",
  "/time/passio-crm": "2026-12-13",
  "/time/dermatology": "2026-12-13",
  "/time/triple-media": "2026-12-12",
  "/time/korea": "2026-12-13",
  "/time/china": "2026-12-13",
  "/time/japan": "2026-12-13",
  "/time/global": "2026-12-13",
  "/time/taiwan": "2026-12-13",
  "/time/korea/homepage": "2026-12-13",
  "/time/korea/blog": "2026-12-13",
  "/time/korea/video": "2026-12-13",
  "/time/korea/map": "2026-12-13",
  "/time/korea/naver-ads": "2026-12-13",
  "/time/korea/meta-ads": "2026-12-13",
  "/time/blog": "2026-12-12",
  "/time/portfolio": "2026-09-25",
  "/time/quote": "2026-09-16",
  "/time/overseas-marketing": "2026-07-29",
  "/people": "2026-12-11",
  "/time/influencers": "2026-12-12",
  "/time/wanghong-marketing": "2026-12-11",
  "/time/japan-influencer-marketing": "2026-12-11",
  "/time/experience-group": "2026-12-12",
  "/time/taiwan-influencer-marketing": "2026-12-11",
  "/people/pay": "2026-08-11",
  "/people/terms": "2026-08-11",
  "/people/privacy": "2026-08-11",
  "/people/refund": "2026-08-11",
  "/space": "2026-06-19",
  "/space/shinan": "2026-06-07",
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.timeofpassion.com";

  // 마케팅 인사이트 — on-domain 블로그 글
  const posts = await loadPosts();
  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/time/blog/${post.slug}`,
    lastModified: new Date(
      "updatedAt" in post && typeof post.updatedAt === "string" ? post.updatedAt : post.date,
    ),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // 협력병원 카탈로그(/hospital)는 브로커·에이전시 전용 숨김 공개 페이지 →
  // 사이트맵에 등재하지 않는다 (2026-07-21 대표 지시). 공개 전환 시 hospitalEntries 복원.

  return [
    {
      url: baseUrl,
      lastModified: LASTMOD["/"],
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/time`,
      lastModified: LASTMOD["/time"],
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/time/blog`,
      lastModified: LASTMOD["/time/blog"],
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...[
      "/time/passio-crm", "/time/dermatology", "/time/triple-media", "/time/korea",
      "/time/china", "/time/japan", "/time/global", "/time/taiwan",
      "/time/korea/homepage", "/time/korea/blog", "/time/korea/video",
      "/time/korea/map", "/time/korea/naver-ads", "/time/korea/meta-ads",
    ].map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: LASTMOD[path],
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...blogEntries,
    {
      url: `${baseUrl}/time/portfolio`,
      lastModified: LASTMOD["/time/portfolio"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/time/quote`,
      lastModified: LASTMOD["/time/quote"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/time/overseas-marketing`,
      lastModified: LASTMOD["/time/overseas-marketing"],
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/people`,
      lastModified: LASTMOD["/people"],
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/time/wanghong-marketing`,
      lastModified: LASTMOD["/time/wanghong-marketing"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/time/japan-influencer-marketing`,
      lastModified: LASTMOD["/time/japan-influencer-marketing"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/time/experience-group`,
      lastModified: LASTMOD["/time/experience-group"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/time/taiwan-influencer-marketing`,
      lastModified: LASTMOD["/time/taiwan-influencer-marketing"],
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/time/influencers`,
      lastModified: LASTMOD["/time/influencers"],
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // 전자상거래법 표시의무 페이지 — PG(전자결제) 가맹 심사에서 실제 접속 확인 대상
    ...["pay", "terms", "privacy", "refund"].map((slug) => ({
      url: `${baseUrl}/people/${slug}`,
      lastModified: LASTMOD[`/people/${slug}`],
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    {
      url: `${baseUrl}/space`,
      lastModified: LASTMOD["/space"],
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/space/shinan`,
      lastModified: LASTMOD["/space/shinan"],
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];
}
