import { usePlaces } from "../../hooks/usePlaces";
import { Loading, ErrorMessage } from "../StatusMessage/StatusMessage";
import styles from "./PlacesToVisit.module.css";

export default function PlacesToVisit({ coords }) {
  const {
    data: places,
    isPending,
    isError,
    error,
    refetch,
  } = usePlaces(coords);

  if (isPending) return <Loading text="A procurar sítios a visitar…" />;
  if (isError) return <ErrorMessage error={error} onRetry={refetch} />;
  if (places.length === 0) {
    return <p>Não encontrámos sítios turísticos perto da capital.</p>;
  }

  return (
    <ul className={styles.grid}>
      {places.map((place) => (
        <li key={place.id}>
          <a
            href={place.url}
            target="_blank"
            rel="noreferrer"
            className={styles.card}
          >
            <img
              src={place.image}
              alt={place.title}
              className={styles.image}
              loading="lazy"
            />
            <div className={styles.body}>
              <h3 className={styles.title}>{place.title}</h3>
              {place.description && (
                <p className={styles.description}>{place.description}</p>
              )}
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
