import Image from "next/image";
import type { CountryId } from "@/data/nav";
import { defaultWorkShots, type WorkShot } from "@/data/workShots";
import styles from "./Proof.module.css";

type Props = {
  title: string;
  description?: string;
} & ({ country: CountryId; shots?: never } | { shots: WorkShot[]; country?: never });

export default function WorkShotsGrid({ title, description, country, shots }: Props) {
  const items = shots ?? defaultWorkShots.filter((shot) => country && shot.countries.includes(country));
  if (!items.length) return null;
  return (
    <section className={styles.section}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      <div className={styles.shots}>
        {items.map((shot) => (
          <figure key={shot.src} className={styles.shot}>
            <Image src={shot.src} alt={shot.alt} width={1200} height={750} sizes="(max-width: 600px) 88vw, 55vw" />
            <figcaption>{shot.client} · {shot.what}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
