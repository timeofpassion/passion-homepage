import type { Metadata } from "next";
import Link from "next/link";
import DirectAnswer from "@/components/DirectAnswer";
import FaqSection from "@/components/FaqSection";
import LastUpdated from "@/components/LastUpdated";
import { PEOPLE } from "@/data/identity";
import { buildOpenGraph } from "@/lib/og";
import { BIZ } from "./_data/biz";

const PEOPLE_FAQ = [
  {
    q: "열정의사람들은 어떤 회사인가요?",
    a: PEOPLE.short,
  },
  {
    q: "AI 마케팅 인트라넷은 무엇인가요?",
    a: "마케팅 회사와 병원이 업무 관리, 콘텐츠 제작, 고객 응대, 성과 측정을 한곳에서 하도록 회사에 맞춘 인트라넷입니다. 진단부터 구축, 사용 교육까지 함께 진행합니다.",
  },
  {
    q: "AI 마케팅 환경 진단·교육은 어떻게 진행되나요?",
    a: "지금 쓰는 업무 도구와 마케팅 흐름을 먼저 진단하고, 인트라넷을 구축한 뒤 직원들이 실제로 쓸 수 있도록 사용 교육까지 함께 진행합니다.",
  },
  {
    q: "글로잇(GLOIT)은 무엇인가요?",
    a: "열정의사람들이 운영하는 해외 손님 유치 플랫폼입니다. 매장과 브랜드가 이미지·영상 제작, 나라별 채널 글쓰기, 다국어 응대·통역을 한곳에서 직접 할 수 있습니다. 자세한 내용은 gloit.co.kr 에서 볼 수 있습니다.",
  },
  {
    q: "인플루언서·체험단 마케팅은 어디에 문의하나요?",
    a: "병원·브랜드 인플루언서·체험단 마케팅은 열정의시간(timeofpassion.com/time)이 맡습니다. 카카오톡 채널로 문의하시면 담당자가 안내합니다.",
  },
];

// og:url 을 요청 주소(쿼리 포함)에 맞춰 동적 생성 → 카카오 캐시 ?v= 우회 갱신 지원.
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return {
    title: {
      absolute: "열정의사람들 | AI 마케팅 인트라넷 구축·개발 IT 회사",
    },
    description: PEOPLE.short,
    openGraph: buildOpenGraph(
      {
        title: "열정의사람들 | AI 마케팅 인트라넷 구축·개발",
        description: PEOPLE.short,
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
      "/people",
      sp,
    ),
  };
}

const SERVICE_DESCRIPTIONS = [
  "마케팅 회사와 병원이 업무 관리, 콘텐츠 제작, 고객 응대, 성과 측정을 한곳에서 하도록 회사에 맞춘 인트라넷을 만듭니다.",
  "진단부터 구축, 사용 교육까지 함께 진행합니다.",
  "매장과 브랜드가 이미지·영상 제작, 나라별 채널 글쓰기, 다국어 응대·통역을 한곳에서 직접 할 수 있습니다.",
];

export default function PeopleHome() {
  return (
    <>
      <section className="ppl-hero">
        <div
          className="ppl-hero__bg"
          style={{ backgroundImage: "url(/portal/people.jpg)" }}
        />
        <div className="ppl-hero__overlay" />
        <div className="ppl-container ppl-hero__inner ppl-fadeup">
          <span className="ppl-hero__badge">AI MARKETING INTRANET · IT</span>
          <h1 className="ppl-hero__h1">
            AI 마케팅 인트라넷을
            <br />
            <b>만드는 IT 회사</b>
          </h1>
          <p className="ppl-hero__sub">{PEOPLE.short}</p>
          <div className="ppl-hero__actions">
            <a
              href={BIZ.kakaoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ppl-btn ppl-btn--red"
            >
              카카오톡 상담 →
            </a>
            <a
              href={PEOPLE.gloitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ppl-btn ppl-btn--ghost"
            >
              글로잇 보기 ↗
            </a>
          </div>
        </div>
      </section>

      <DirectAnswer
        eyebrow="ABOUT"
        question="열정의사람들은 어떤 회사인가요?"
        answer={PEOPLE.long.join(" ")}
        accent="#1e63c8"
        color="#0f172a"
        subColor="#475569"
        background="#ffffff"
      />

      <section className="ppl-section" id="service" style={{ background: "#fff" }}>
        <div className="ppl-container">
          <span className="ppl-eyebrow">SERVICE</span>
          <h2 className="ppl-section-title">열정의사람들이 하는 일</h2>
          <div className="ppl-svc-grid">
            {PEOPLE.services.map((title, i) => (
              <div key={title} className="ppl-svc-card">
                <span className="ppl-svc-card__num">0{i + 1}</span>
                <h3 className="ppl-svc-card__title">{title}</h3>
                <p className="ppl-svc-card__desc">{SERVICE_DESCRIPTIONS[i]}</p>
                {i === 2 && (
                  <a
                    href={PEOPLE.gloitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ppl-btn ppl-btn--ghost"
                  >
                    gloit.co.kr ↗
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2026-12-10 대표 결정 — 인플루언서 소개는 열정의시간으로 옮김. 옛 인플루언서 쪽(/people/influencers 등)은 경로 유지, 이전 작업은 별도. */}
      <section className="ppl-time-note">
        <div className="ppl-container">
          <p>병원·브랜드 인플루언서·체험단 마케팅은 열정의시간이 맡습니다.</p>
          <Link href="/time">열정의시간 바로가기 →</Link>
        </div>
      </section>

      <FaqSection
        items={PEOPLE_FAQ}
        accent="#1e63c8"
        color="#0f172a"
        subColor="#475569"
        background="#ffffff"
        borderColor="rgba(15,23,42,0.1)"
      />
      <LastUpdated date="2026.12.10" color="#94a3b8" background="#ffffff" />

      <section className="ppl-cta-band">
        <div className="ppl-container">
          <h2>우리 회사에 맞는 AI 마케팅 인트라넷</h2>
          <p>{SERVICE_DESCRIPTIONS[1]}</p>
          <a
            href={BIZ.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ppl-btn"
          >
            카카오톡 상담 →
          </a>
        </div>
      </section>
    </>
  );
}
