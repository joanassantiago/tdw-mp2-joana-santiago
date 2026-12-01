import { useCountrySummary } from "../../hooks/useCountrySummary";
import styles from "./CountrySummary.module.css";

export default function CountrySummary({ country }) {
  const { data: summary, isPending } = useCountrySummary(country);

  if (isPending) return <p className={styles.loading}>A carregar descrição…</p>;
  if (!summary) return null;

  return (
    <div className={styles.summary}>
      <p className={styles.text}>{summary.text}</p>
      <a
        href={summary.url}
        target="_blank"
        rel="noreferrer"
        className={styles.more}
      >
        Ler mais na Wikipédia →
      </a>
    </div>
  );
}
