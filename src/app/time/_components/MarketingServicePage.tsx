import type { Metadata } from "next";
import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import BackgroundEffects from "@/components/BackgroundEffects";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FaqSection from "@/components/FaqSection";
import Reveal from "@/components/Reveal";
import KakaoFloat from "@/components/KakaoFloat";

const BASE = "https://www.timeofpassion.com";

export function serviceMetadata(title: string, description: string, path: string, keywords: string[]): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: `${BASE}${path}` },
    openGraph: {
      title,
      description,
      url: `${BASE}${path}`,
      siteName: "열정의시간",
      locale: "ko_KR",
      type: "website",
      images: [{ url: "/time/og-time-v2.jpg", width: 1200, height: 630, alt: "열정의시간" }],
    },
  };
}

export function ServiceCards({ items }: { items: { title: string; description: string }[] }) {
  return (
    <Reveal style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 20 }}>
      {items.map((item) => (
        <article key={item.title} style={{ minWidth: 0, padding: "1.6rem", border: "1px solid rgba(255,255,255,.12)", background: "#0a0a0a" }}>
          <h3 style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: 12 }}>{item.title}</h3>
          <p style={{ color: "rgba(255,255,255,.7)", lineHeight: 1.8 }}>{item.description}</p>
        </article>
      ))}
    </Reveal>
  );
}

type Props = {
  title: string;
  description: string;
  path: string;
  faq: ComponentProps<typeof FaqSection>["items"];
  children: ReactNode;
  schemaType?: "Service" | "WebPage";
  consultation?: ReactNode;
  breadcrumb?: ReactNode;
  showHeaderActions?: boolean;
  areaServed?: string[];
};

export default function MarketingServicePage({ title, description, path, faq, children, schemaType = "Service", consultation, breadcrumb, showHeaderActions = true, areaServed }: Props) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${BASE}${path}/#${schemaType === "Service" ? "service" : "webpage"}`,
    name: title,
    description,
    url: `${BASE}${path}`,
    ...(areaServed ? { areaServed: areaServed.map((name) => ({ "@type": "Country", name })) } : {}),
    [schemaType === "Service" ? "provider" : "publisher"]: {
      "@type": "Organization",
      "@id": `${BASE}/time/#organization`,
      name: "열정의시간",
      url: `${BASE}/time`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <BackgroundEffects />
      <div className="relative z-10">
        <Header />
        <main>
          <header style={{ padding: "8rem 6% 3rem", maxWidth: 1180, margin: "0 auto" }}>
            {breadcrumb}
            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.4rem)", fontWeight: 800, lineHeight: 1.25, color: "#E63329" }}>{title}</h1>
            <p style={{ maxWidth: 780, marginTop: 24, lineHeight: 1.8, color: "rgba(255,255,255,.8)" }}>{description}</p>
            {showHeaderActions && <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
              <Link href="/time/diagnosis" className="btn-primary">무료 진단</Link>
              <Link href="/time/quote" className="btn-ghost">견적 의뢰</Link>
            </div>}
          </header>
          <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 6%", display: "grid", gap: "4rem" }}>{children}</div>
          {faq.length > 0 && <FaqSection eyebrow="" items={faq} accent="#E63329" />}
          {consultation}
        </main>
        <Footer />
      </div>
      <KakaoFloat />
    </>
  );
}
