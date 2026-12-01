import styles from "./Pagination.module.css";

function getPages(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const visible = [1, page - 1, page, page + 1, totalPages]
    .filter((p) => p >= 1 && p <= totalPages)
    .filter((p, i, list) => list.indexOf(p) === i)
    .sort((a, b) => a - b);

  const pages = [];
  visible.forEach((p, i) => {
    const previous = visible[i - 1];
    if (previous && p - previous === 2) pages.push(previous + 1);
    if (previous && p - previous > 2) pages.push("…");
    pages.push(p);
  });
  return pages;
}

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="Paginação">
      {getPages(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className={styles.gap}>
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Página ${p}`}
            className={
              p === page ? `${styles.button} ${styles.active}` : styles.button
            }
          >
            {p}
          </button>
        ),
      )}
    </nav>
  );
}
