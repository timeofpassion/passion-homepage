import { TIME } from "@/data/identity";

export default function KakaoFloat() {
  return (
    <nav className="pf-float" aria-label="카카오톡 상담">
      <style>{`
        .pf-float{position:fixed;right:24px;bottom:24px;z-index:100}
        .pf-btn{width:52px;height:52px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#FEE500;box-shadow:0 4px 18px rgba(0,0,0,.3);transition:transform .2s}
        .pf-btn:hover,.pf-btn:focus-visible{transform:scale(1.08)}
        .pf-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}
        @media(max-width:600px){.pf-float{right:14px;bottom:14px}.pf-btn{width:46px;height:46px}}
        @media(prefers-reduced-motion:reduce){.pf-btn{transition:none}.pf-btn:hover,.pf-btn:focus-visible{transform:none}}
      `}</style>
      <a className="pf-btn" href={TIME.kakaoChat} target="_blank" rel="noopener noreferrer" aria-label="카카오톡 채널 상담">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#3C1E1E" aria-hidden="true">
          <path d="M12 3c-5.523 0-10 3.538-10 7.9 0 2.85 1.848 5.347 4.636 6.74l-1.185 4.316c-.056.205.18.366.353.243l5.06-3.327c.373.048.755.074 1.146.074 5.523 0 10-3.538 10-7.9S17.523 3 12 3z" />
        </svg>
      </a>
    </nav>
  );
}
