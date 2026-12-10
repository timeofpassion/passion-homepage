import { PEOPLE } from "@/data/identity";
import type { Metadata } from "next";
import Link from "next/link";
import "./people.css";
import "./_styles/legal.css";
import PplHeader from "./_components/PplHeader";
import { BIZ } from "./_data/biz";

// 열정의시간 카카오톡 채널 상담(채팅) — 전사 공용 채널
const KAKAO_URL = BIZ.kakaoUrl;

export const metadata: Metadata = {
  description: PEOPLE.short,
  keywords: [
    "열정의사람들",
    "AI 마케팅 인트라넷",
    "인트라넷 구축",
    "인트라넷 개발",
    "마케팅 업무 관리 시스템",
    "병원 인트라넷",
    "마케팅 자동화",
    "글로잇",
    "GLOIT",
    "해외 손님 유치 플랫폼",
  ],
  alternates: { canonical: "https://www.timeofpassion.com/people" },
  openGraph: {
    title: "열정의사람들 | AI 마케팅 인트라넷 구축·개발",
    description: PEOPLE.short,
    url: "https://www.timeofpassion.com/people",
    siteName: "열정의사람들",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/people/og-people-v2.jpg",
        width: 1200,
        height: 630,
        alt: "열정의사람들 — AI 마케팅 인트라넷 구축·개발 IT 회사",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "열정의사람들 | AI 마케팅 인트라넷 구축·개발",
    description: PEOPLE.oneLine,
    images: ["/people/og-people-v2.jpg"],
  },
};

// JSON-LD 구조화된 데이터 (열정의사람들 — /people)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "Corporation"],
      "@id": "https://www.timeofpassion.com/people/#organization",
      name: PEOPLE.name,
      alternateName: PEOPLE.nameEn,
      legalName: BIZ.companyName,
      taxID: BIZ.bizNumber,
      telephone: BIZ.tel,
      email: BIZ.email,
      address: {
        // ⚠️ 아래 3줄을 합치면 BIZ.address 와 같아야 한다 (푸터·플레이스·구글 NAP 일치)
        "@type": "PostalAddress",
        streetAddress: "입춘로 45, B동 10층 06-08호",
        addressLocality: "원주시",
        addressRegion: "강원특별자치도",
        addressCountry: "KR",
      },
      url: PEOPLE.url,
      foundingDate: PEOPLE.foundingDate,
      description: PEOPLE.short,
      slogan: PEOPLE.oneLine,
      knowsAbout: [
        "AI 마케팅 인트라넷",
        "인트라넷 구축",
        "업무 관리 시스템 개발",
        "마케팅 자동화",
        "해외 손님 유치 플랫폼",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI 마케팅 서비스",
        itemListElement: PEOPLE.services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
      parentOrganization: {
        "@type": "Organization",
        name: "PASSION GROUP",
        url: "https://www.timeofpassion.com",
      },
      areaServed: [{ "@type": "Country", name: "대한민국" }],
    },
    {
      "@type": "SoftwareApplication",
      name: "글로잇 (GLOIT)",
      url: PEOPLE.gloitUrl,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: PEOPLE.long[2],
      publisher: {
        "@id": "https://www.timeofpassion.com/people/#organization",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://www.timeofpassion.com/people/#website",
      url: "https://www.timeofpassion.com/people",
      name: "열정의사람들",
      publisher: {
        "@id": "https://www.timeofpassion.com/people/#organization",
      },
      inLanguage: "ko-KR",
    },
  ],
};

export default function PeopleLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="ppl-root">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PplHeader />

      {children}

      <footer className="ppl-footer">
        <div className="ppl-container ppl-footer__grid">
          <div>
            <div className="ppl-footer__brand">
              열정의<b>사람들</b>
            </div>
            <p>
              {PEOPLE.oneLine.split(", ")[0]}
              <br />
              <a href={PEOPLE.gloitUrl} target="_blank" rel="noopener noreferrer">
                글로잇 gloit.co.kr
              </a>
            </p>
          </div>

          <div className="ppl-footer__col">
            <h4>Company</h4>
            <p>상호: {BIZ.companyName}</p>
            <p>대표: {BIZ.ceo}</p>
            <p>사업자등록번호: {BIZ.bizNumber}</p>
            <p>통신판매업신고번호: {BIZ.mailOrderNumber}</p>
            <p>주소: {BIZ.address}</p>
          </div>

          <div className="ppl-footer__col">
            <h4>Contact</h4>
            <p>전화: {BIZ.tel}</p>
            <p>이메일: {BIZ.email}</p>
            <p>개인정보관리책임자: {BIZ.privacyOfficer}</p>
            <p>
              <a
                href={KAKAO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ppl-footer__kakao"
              >
                💬 카카오톡 채널 상담
              </a>
              <br />
              <Link href="/">← PASSION GROUP</Link>
            </p>
          </div>
        </div>
        <div className="ppl-container ppl-footer__bottom">
          <nav className="ppl-footer__legal">
            <Link href="/people/terms">이용약관</Link>
            <Link href="/people/privacy">
              <b>개인정보처리방침</b>
            </Link>
            <Link href="/people/refund">취소·환불 규정</Link>
            <Link href="/people/pay">결제 안내</Link>
          </nav>
          <span>© 2026 열정의사람들. ALL RIGHTS RESERVED.</span>
        </div>
      </footer>

      <a
        href={KAKAO_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="ppl-kakao"
        aria-label="카카오톡 상담"
      >
        💬 카톡 상담
      </a>
    </div>
  );
}
