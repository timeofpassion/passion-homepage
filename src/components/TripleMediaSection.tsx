import Link from "next/link";
import SectionLabel from "./SectionLabel";
import Reveal from "./Reveal";
import TripleMediaTable from "./TripleMediaTable";

export default function TripleMediaSection() {
  return (
    <section style={{ position: "relative", zIndex: 20, padding: "5rem 0", borderTop: "1px solid rgba(255,255,255,.1)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 6%", minWidth: 0 }}>
        <Reveal>
          <SectionLabel>트리플 미디어</SectionLabel>
          <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 900, lineHeight: 1.3, overflowWrap: "anywhere" }}>온드 · 언드 · 페이드, 나라마다 한 전략으로</h2>
          <p style={{ maxWidth: 780, margin: "24px 0 32px", lineHeight: 1.8, color: "rgba(255,255,255,.75)" }}>
            국내·해외 병원 마케팅을 한 팀이 운영하고, 직접 하려는 병원에는 AI 마케팅 시스템을 구축합니다.
            온드·언드·페이드를 나라마다 한 팀 · 한 전략 · 한 성과판으로 통합 운영합니다.
          </p>
          <TripleMediaTable />
          <Link href="/time/triple-media" className="btn-primary" style={{ marginTop: 28, maxWidth: "100%", whiteSpace: "normal", textAlign: "center" }}>트리플 미디어로 일하는 방식 보기</Link>
        </Reveal>
      </div>
    </section>
  );
}
