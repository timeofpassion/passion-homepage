import type { ComponentProps } from "react";
import Link from "next/link";
import FaqSection from "@/components/FaqSection";
import SectionLabel from "@/components/SectionLabel";
import { koreaServiceGroups } from "@/data/nav";
import { mediaTypes, type MediaKind } from "@/data/tripleMedia";
import MarketingServicePage, { ServiceCards } from "./MarketingServicePage";
import MarketingConsultation from "./MarketingConsultation";
import styles from "./MarketingContent.module.css";

export type ProductPageProps = {
  title: string;
  description: string;
  path: string;
  media: MediaKind;
  services: ComponentProps<typeof ServiceCards>["items"];
  steps: { title: string; description: string }[];
  faq: ComponentProps<typeof FaqSection>["items"];
};

export function ProductBreadcrumb({ media, title }: { media: MediaKind; title: string }) {
  return (
    <nav aria-label="현재 위치" className={styles.breadcrumb}>
      <Link href="/time/korea">국내 마케팅</Link>
      <span aria-hidden="true">›</span>
      <span>{mediaTypes.find(({ id }) => id === media)!.label}</span>
      <span aria-hidden="true">›</span>
      <span aria-current="page">{title}</span>
    </nav>
  );
}

export default function ProductPage({ title, description, path, media, services, steps, faq }: ProductPageProps) {
  const mediaLabel = mediaTypes.find(({ id }) => id === media)!.label;
  const nextProducts = koreaServiceGroups.filter(({ id }) => id !== media).map((group) => ({
    media: group.label,
    product: group.items.find(({ ready }) => ready)!,
  }));
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "국내 마케팅", item: "https://www.timeofpassion.com/time/korea" },
      { "@type": "ListItem", position: 2, name: mediaLabel, item: `https://www.timeofpassion.com/time/korea#${media}` },
      { "@type": "ListItem", position: 3, name: title, item: `https://www.timeofpassion.com${path}` },
    ],
  };

  return (
    <MarketingServicePage
      title={title} description={description} path={path} faq={faq}
      breadcrumb={<ProductBreadcrumb media={media} title={title} />}
      showHeaderActions={false}
      consultation={<>
        <section className={`${styles.section} ${styles.consultation}`}>
          <SectionLabel>다음 미디어로</SectionLabel>
          <h2>다른 국내 미디어 상품도 살펴보세요</h2>
          <div className={styles.products}>{nextProducts.map(({ media: label, product }) => (
            <article key={product.href} className={styles.product}>
              <h3>{label} · {product.label}</h3>
              <p>{product.description}</p>
              <Link href={product.href}>{product.label} 보기 →</Link>
            </article>
          ))}</div>
        </section>
        <MarketingConsultation />
      </>}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }} />
      <section className={styles.section}>
        <SectionLabel>트리플 미디어</SectionLabel>
        <h2>트리플 미디어 중 어디인가</h2>
        <div className={styles.mediaDiagram}>{mediaTypes.map((type) => (
          <div key={type.id} className={`${styles.mediaCell} ${type.id === media ? styles.mediaActive : ""}`}>
            <h3>{type.label}{type.id === media ? " · 이 상품" : ""}</h3>
            <p>{type.definition}</p>
            <ul>{koreaServiceGroups.find(({ id }) => id === type.id)!.items.map((item) => (
              <li key={item.href}>{item.href === path
                ? <span aria-current="page">{item.label}</span>
                : <Link href={item.href}>{item.label} →</Link>}</li>
            ))}</ul>
          </div>
        ))}</div>
      </section>
      <section className={styles.section}>
        <SectionLabel>해 드리는 일</SectionLabel>
        <h2>{title}, 이렇게 돕습니다</h2>
        <ServiceCards items={services} />
      </section>
      <section className={styles.section}>
        <SectionLabel>진행 순서</SectionLabel>
        <h2>확인부터 운영까지</h2>
        <ol className={styles.journey}>{steps.map((step, index) => (
          <li key={step.title}>
            <span>{index + 1}</span>
            <h3>{step.title}</h3>
            <p className={styles.stepDescription}>{step.description}</p>
          </li>
        ))}</ol>
      </section>
      <section className={styles.section}>
        <SectionLabel>포트폴리오</SectionLabel>
        <h2>이 상품 실제 작업</h2>
        <div className={styles.products}>{[1, 2].map((slot) => (
          <div key={slot} className={styles.portfolioPlaceholder}>실제 작업 화면 들어갈 자리</div>
        ))}</div>
      </section>
    </MarketingServicePage>
  );
}
