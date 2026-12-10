import { PEOPLE, TIME } from "@/data/identity";
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["100", "300", "400", "700"],
});

const GROUP_DESCRIPTION = "병원 전문 국내·해외 마케팅 회사 열정의시간, AI 마케팅 인트라넷을 만드는 IT 회사 열정의사람들, 공간 비즈니스 열정의공간 — PASSION GROUP.";

export const metadata: Metadata = {
  verification: {
    google: "06n0KQdVtbte3e34Vp7VSlit0C3e8qqZmTDWaabne4Y",
    other: {
      "naver-site-verification": "4e9d8fd7b3f7336ec492afdb8fd61f5af93e5e07",
      // Bing Webmaster Tools (ChatGPT 서치·Perplexity가 Bing 인덱스 사용 → GEO 필수)
      "msvalidate.01": "994BEF517009C3276F0672E10D85AA5C",
    },
  },
  title: {
    default: "PASSION GROUP | 열정의시간 · 열정의사람들 · 열정의공간",
    template: "%s | PASSION GROUP",
  },
  description: GROUP_DESCRIPTION,
  openGraph: {
    title: "PASSION GROUP | 열정의시간 · 열정의사람들 · 열정의공간",
    description: GROUP_DESCRIPTION,
    url: "https://www.timeofpassion.com",
    siteName: "PASSION GROUP",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/og-passion-v2.jpg",
        width: 1200,
        height: 630,
        alt: "PASSION GROUP — 열정의시간 · 열정의사람들 · 열정의공간",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PASSION GROUP",
    description: GROUP_DESCRIPTION,
    images: ["/og-passion-v2.jpg"],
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
    canonical: "https://www.timeofpassion.com",
  },
  metadataBase: new URL("https://www.timeofpassion.com"),
};

// JSON-LD 구조화된 데이터 (PASSION GROUP — 그룹 레벨)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.timeofpassion.com/#organization",
      name: "PASSION GROUP",
      alternateName: "열정 그룹",
      url: "https://www.timeofpassion.com",
      description:
        "병원 전문 국내·해외 마케팅 회사 열정의시간, AI 마케팅 인트라넷을 만드는 IT 회사 열정의사람들, 공간 비즈니스 열정의공간으로 이루어진 그룹입니다.",
      subOrganization: [
        {
          "@type": "Organization",
          "@id": "https://www.timeofpassion.com/time/#organization",
          name: TIME.name,
          url: "https://www.timeofpassion.com/time",
          description: TIME.oneLine,
        },
        {
          "@type": "Organization",
          "@id": "https://www.timeofpassion.com/people/#organization",
          name: PEOPLE.name,
          url: "https://www.timeofpassion.com/people",
          description: PEOPLE.oneLine,
        },
        {
          "@type": "Organization",
          name: "열정의공간",
          url: "https://www.timeofpassion.com/space",
          description: "새로운 공간비즈니스를 준비하는 기업",
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.timeofpassion.com/#website",
      url: "https://www.timeofpassion.com",
      name: "PASSION GROUP",
      publisher: {
        "@id": "https://www.timeofpassion.com/#organization",
      },
      inLanguage: "ko-KR",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${jetbrainsMono.variable}`}>
      <head>
        {/* Pretendard — 자체 호스팅(globals.css @font-face) + preload 로 외부 CDN 의존 제거 */}
        <link
          rel="preload"
          href="/fonts/PretendardVariable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen">{children}</body>
      <GoogleAnalytics />
    </html>
  );
}
