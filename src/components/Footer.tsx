import Link from "next/link";
import { TIME } from "@/data/identity";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__grid">
        <div className="site-footer__col">
          <div className="site-footer__brand">열정의시간</div>
          <p>
            병원 전문 국내·해외 마케팅 회사
            <br />
            {TIME.since}
          </p>
        </div>

        <div className="site-footer__col">
          <h4>SERVICES</h4>
          <p>
            {TIME.services.map((service) => (
              <span key={service} style={{ display: "block" }}>
                <Link href={service.startsWith("인플루언서") ? "/time/experience-group" : "/time#services"}>{service.split(" (")[0]}</Link>
              </span>
            ))}
            <span style={{ display: "block" }}>
              <Link href="/time/blog">마케팅 인사이트</Link>
            </span>
            <span style={{ display: "block" }}>
              <Link href="/time/quote">견적 의뢰</Link>
            </span>
            <span style={{ display: "block" }}>
              <Link href="/">PASSION GROUP 포털</Link>
            </span>
          </p>
        </div>

        <div className="site-footer__col">
          <h4>CONTACT</h4>
          <p>
            <a href="mailto:ceo@timeofpassion.com">ceo@timeofpassion.com</a>
            <br />
            카카오톡 채널{" "}
            <a
              href={TIME.kakaoChat}
              target="_blank"
              rel="noopener noreferrer"
            >
              열정의시간
            </a>
            <br />
            <a href={`tel:${TIME.tel}`}>{TIME.tel}</a>
            <br />
            {TIME.address.full}
          </p>
        </div>
      </div>

      <div className="site-footer__bottom">
        © 2026 열정의시간. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}
