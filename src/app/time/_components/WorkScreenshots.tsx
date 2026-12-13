import styles from "./MarketingContent.module.css";

export type WorkScreenshot = { src: string; alt: string; width?: string };

export default function WorkScreenshots({ title, images }: { title: string; images: WorkScreenshot[] }) {
  const availableImages = images.filter(({ src }) => src.trim());
  if (availableImages.length === 0) return null;

  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      <div className={styles.products}>
        {availableImages.map((image) => (
          <figure key={image.src} style={{ minWidth: 0 }}>
            {/* 원본 비율을 유지하며, 등록된 경로만 표시한다. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt={image.alt} loading="lazy" style={{ display: "block", width: image.width ?? "100%", maxWidth: "100%", height: "auto" }} />
            <figcaption>{image.alt}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
