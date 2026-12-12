import Link from "next/link";
import BackgroundEffects from "@/components/BackgroundEffects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FixedCTA from "@/components/FixedCTA";
import KakaoFloat from "@/components/KakaoFloat";
import "./influencer.css";

const SERVICES = [
  ["experience-group", "체험단·기자단"],
  ["influencers", "인플루언서"],
  ["japan-influencer-marketing", "일본"],
  ["taiwan-influencer-marketing", "대만"],
  ["wanghong-marketing", "중국 왕홍"],
] as const;

export default function InfluencerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BackgroundEffects />
      <div className="time-influencer relative z-10">
        <Header />
        <main>
          <nav className="inf-container inf-nav" aria-label="인플루언서 서비스">
            {SERVICES.map(([slug, label]) => (
              <Link key={slug} href={`/time/${slug}`}>{label}</Link>
            ))}
          </nav>
          {children}
        </main>
        <Footer />
      </div>
      <FixedCTA />
      <KakaoFloat />
    </>
  );
}
