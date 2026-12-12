import { mediaTypes, tripleMedia } from "@/data/tripleMedia";
import styles from "./TripleMediaTable.module.css";

export default function TripleMediaTable() {
  return (
    <div className={styles.root}>
      <table className={styles.table}>
        <caption className="sr-only">나라별 온드 · 언드 · 페이드 미디어 채널</caption>
        <thead><tr><th scope="col">미디어</th>{tripleMedia.map((country) => <th key={country.id} scope="col">{country.label}</th>)}</tr></thead>
        <tbody>{mediaTypes.map((media) => (
          <tr key={media.id}>
            <th scope="row">{media.label}</th>
            {tripleMedia.map((country) => <td key={country.id}>{country.channels[media.id]}</td>)}
          </tr>
        ))}</tbody>
      </table>
      <div className={styles.cards}>
        {tripleMedia.map((country) => (
          <article key={country.id} className={styles.card}>
            <h3>{country.label}</h3>
            <dl>{mediaTypes.map((media) => (
              <div key={media.id}><dt>{media.label}</dt><dd>{country.channels[media.id]}</dd></div>
            ))}</dl>
          </article>
        ))}
      </div>
    </div>
  );
}
