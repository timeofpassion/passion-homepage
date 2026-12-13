import Link from "next/link";
import { TIME } from "@/data/identity";
import { navItems } from "@/data/nav";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className={`site-footer__grid ${styles.grid}`}>
        <div className="site-footer__col">
          <div className="site-footer__brand">열정의시간</div>
          <p>
            병원 전문 국내·해외 마케팅 회사
            <br />
            {TIME.since}
          </p>
        </div>

        <div className="site-footer__col">
          <h4>서비스</h4>
          <p>
            {navItems.filter((item) => item.href !== "/time").map((item) => (
              <span key={item.href} style={{ display: "block" }}>
                <Link href={item.href}>{item.label}</Link>
              </span>
            ))}
            <span style={{ display: "block" }}>
              <Link href="/">PASSION GROUP 포털</Link>
            </span>
          </p>
        </div>

        <div className="site-footer__col">
          <h4>진료과</h4>
          <p><Link href="/time/dermatology">피부과 마케팅</Link></p>
        </div>

        <div className="site-footer__col">
          <h4>연락처</h4>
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
