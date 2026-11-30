import { Link, useLocation } from "react-router";
import styles from "./CountryCard.module.css";

export default function CountryCard({ country }) {
  const location = useLocation();

  return (
    <Link
      to={`/paises/${country.code}`}
      state={{ fromSearch: location.search }}
      className={styles.card}
    >
      <img
        src={country.flag}
        alt={`Bandeira de ${country.name}`}
        className={styles.flag}
        loading="lazy"
      />
      <div className={styles.body}>
        <h2 className={styles.name}>{country.name}</h2>
        <p className={styles.info}>Capital: {country.capital}</p>
        <p className={styles.info}>
          População: {country.population.toLocaleString("pt-PT")}
        </p>
      </div>
    </Link>
  );
}
