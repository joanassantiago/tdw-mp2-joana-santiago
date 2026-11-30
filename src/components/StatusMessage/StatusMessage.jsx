import styles from "./StatusMessage.module.css";

export function Loading({ text = "A carregar…" }) {
  return <p className={styles.message}>{text}</p>;
}

export function ErrorMessage({ error, onRetry }) {
  return (
    <div className={`${styles.message} ${styles.error}`}>
      <p>Algo correu mal: {error.message}</p>
      {onRetry && <button onClick={onRetry}>Tentar outra vez</button>}
    </div>
  );
}
