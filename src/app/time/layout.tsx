import { TIME } from "@/data/identity";
import type { Metadata } from "next";
import { TIME_DESCRIPTION } from "./description";
import InquirySource from "@/components/InquirySource";

export const metadata: Metadata = {
  title: {
    default: "열정의시간 | 병원 마케팅 & 해외환자 유치 전문 에이전시",
    template: "%s | 열정의시간",
  },
  description: TIME_DESCRIPTION,
  keywords: [...new Set([
    ...TIME.keywords,
    "열정의시간",
    "병원마케팅",
    "병원마케팅대행",
    "병원마케팅업체",
    "병원마케팅에이전시",
    "의료마케팅",
    "의료마케팅대행사",
    "병원광고",
    "병원광고대행",
    "국내마케팅",
    "해외마케팅",
    "해외환자유치",
    "일본마케팅",
    "일본환자유치",
    "중국마케팅",
    "중국환자유치",
    "대만마케팅",
    "대만환자유치",
    "의료관광마케팅",
    "병원블로그마케팅",
    "병원SEO",
    "병원영상마케팅",
    "성형외과마케팅",
    "피부과마케팅",
    "치과마케팅",
    "한의원마케팅",
    "강남병원마케팅",
    "병원플레이스",
    "병원바이럴마케팅",
    "샤오홍슈마케팅",
    "라인마케팅",
    "영미권마케팅",
    "병원체험단",
    "병원마케팅컨설팅",
    "AI검색노출",
  ])],
  openGraph: {
    title: "열정의시간 | 병원 마케팅 & 해외환자 유치 전문 에이전시",
    description: TIME_DESCRIPTION,
    url: "https://www.timeofpassion.com/time",
    siteName: "열정의시간",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/time/og-time-v2.jpg",
        width: 1200,
        height: 630,
        alt: "열정의시간 — 병원 마케팅 & 해외환자 유치 전문 에이전시",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "열정의시간 | 병원 마케팅 & 해외환자 유치 전문",
    description: TIME.oneLine,
    images: ["/time/og-time-v2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://www.timeofpassion.com/time",
  },
};

// JSON-LD 구조화된 데이터 (열정의시간 — /time)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://www.timeofpassion.com/time/#organization",
      name: TIME.name,
      alternateName: TIME.nameEn,
      url: TIME.url,
      logo: "https://www.timeofpassion.com/logo_passion.png",
      slogan: TIME.oneLine,
      description: TIME_DESCRIPTION,
      foundingDate: TIME.foundingYear,
      telephone: TIME.telIntl,
      email: TIME.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: TIME.address.street,
        addressLocality: TIME.address.locality,
        addressRegion: TIME.address.region,
        addressCountry: TIME.address.country,
      },
      identifier: {
        "@type": "PropertyValue",
        name: TIME.license.name,
        value: TIME.license.value,
      },
      areaServed: ["대한민국", "중국", "일본", "대만", "미국", "영국", "캐나다", "호주"].map((name) => ({
        "@type": "Country",
        name,
      })),
      knowsAbout: TIME.keywords,
      sameAs: TIME.sameAs,
      parentOrganization: {
        "@type": "Organization",
        name: "PASSION GROUP",
        url: "https://www.timeofpassion.com",
      },
      priceRange: "$$",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "병원 마케팅 서비스",
        itemListElement: TIME.services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.timeofpassion.com/time/#website",
      url: "https://www.timeofpassion.com/time",
      name: "열정의시간",
      publisher: {
        "@id": "https://www.timeofpassion.com/time/#organization",
      },
      inLanguage: "ko-KR",
    },
  ],
};

export default function TimeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* JS 미실행 시 스크롤 리빌 콘텐츠가 숨지 않도록 폴백 */}
      <noscript>
        <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <InquirySource />
      {children}
    </>
  );
}
