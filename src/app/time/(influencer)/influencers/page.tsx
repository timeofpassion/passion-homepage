import type { Metadata } from "next";
import InfluencerFilter from "../_components/InfluencerFilter";
import { getInfluencers, buildNetworkStats } from "../_data/people-data";
import { COUNTRY_LABEL } from "../_data/sample";
import { ProductBreadcrumb } from "../../_components/ProductPage";

export const metadata: Metadata = {
  title: { absolute: "인플루언서 | 열정의시간" },
  description:
    "열정의시간이 보유한 한국·일본·중국·대만·베트남 현지 인플루언서를 국가·분야별로 살펴보세요. 2019년부터 병원 마케팅 · 2023년 설립.",
  openGraph: {
    title: "인플루언서 | 열정의시간",
    description: "열정의시간이 운영하는 한국·일본·중국·대만·베트남 현지 인플루언서 네트워크. 2019년부터 병원 마케팅 · 2023년 설립.",
    url: "https://www.timeofpassion.com/time/influencers",
    siteName: "열정의시간",
    locale: "ko_KR",
    type: "website",
    images: ["/time/og-time-v2.jpg"],
  },
  alternates: { canonical: "https://www.timeofpassion.com/time/influencers" },
};

export default async function InfluencersPage() {
  const { influencers } = await getInfluencers();
  // 보유 네트워크 규모(고정) — 아래 필터 목록은 실데이터 연동
  const networkStats = buildNetworkStats();
  const networkTotal = networkStats.reduce((sum, s) => sum + s.count, 0);
  const marketLabels = networkStats
    .map((s) => COUNTRY_LABEL[s.country])
    .join(" · ");

  return (
    <section className="inf-section">
      <div className="inf-container">
        <ProductBreadcrumb media="earned" title="인플루언서" />
        <span className="inf-eyebrow">INFLUENCERS</span>
        <h1 className="inf-section-title">보유 인플루언서</h1>
        <p className="inf-section-sub">
          {marketLabels || "한국·일본·중국·대만·베트남"}, 총{" "}
          {networkTotal.toLocaleString()}명+의 현지 인플루언서 네트워크.
          국가·플랫폼·분야로 필터링해 보세요.
        </p>

        <div className="inf-prepnote">
          <span className="inf-prepnote__badge">안내</span>
          <p>
            아래 인플루언서는 실제 열정의시간에 등록되어 있는 인플루언서입니다.
            초상권 보호와 직접 컨택 방지를 위해 프로필을 자동 AI 이미지로 대체했으며,
            인플루언서 관련 문의는 회사 카카오톡 채널로 주시기 바랍니다.
          </p>
        </div>

        <InfluencerFilter data={influencers} />
      </div>
    </section>
  );
}
