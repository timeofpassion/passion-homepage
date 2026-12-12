import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // 진단 리포트 PDF — pdfkit 은 기본 글꼴 데이터(.afm)를 파일로 읽어서 번들하면 깨진다
  serverExternalPackages: ["pdfkit"],
  async redirects() {
    // 기존 주소(북마크·외부 링크) → /time 하위 새 주소로 영구 이동
    return [
      // 인플루언서·체험단 사업을 열정의시간으로 이전 (2026-12-10 대표 결정).
      { source: "/people/experience-group/:path*", destination: "/time/experience-group/:path*", permanent: true },
      { source: "/people/influencers/:path*", destination: "/time/influencers/:path*", permanent: true },
      { source: "/people/japan-influencer-marketing/:path*", destination: "/time/japan-influencer-marketing/:path*", permanent: true },
      { source: "/people/taiwan-influencer-marketing/:path*", destination: "/time/taiwan-influencer-marketing/:path*", permanent: true },
      { source: "/people/wanghong-marketing/:path*", destination: "/time/wanghong-marketing/:path*", permanent: true },
      { source: "/quote", destination: "/time/quote", permanent: true },
      { source: "/quote/:id", destination: "/time/quote/:id", permanent: true },
      { source: "/services/:id", destination: "/time/services/:id", permanent: true },
      { source: "/review-studio", destination: "/time/review-studio", permanent: true },
      // 협력병원: 기존 /ko/hospitals(언어별) → /hospital 통합 페이지로 영구 이동
      { source: "/:lang(ko|en|ja|zh-cn|zh-tw|vi)/hospitals", destination: "/hospital", permanent: true },
      { source: "/:lang(ko|en|ja|zh-cn|zh-tw|vi)/hospitals/:slug", destination: "/hospital", permanent: true },
    ];
  },
};

export default nextConfig;
