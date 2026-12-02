import { Link, useLocation } from "react-router";
import Card from "../Card/Card";
import styles from "./CountryCard.module.css";

export default function CountryCard({ country }) {
  const location = useLocation();

  return (
    <Card
      as={Link}
      to={`/paises/${country.code}`}
      state={{ fromSearch: location.search }}
      className={styles.card}
    >
      <Card.Img
        src={country.flag}
        alt={`Bandeira de ${country.name}`}
        className={styles.flag}
        loading="lazy"
      />
      <Card.Title as="h2" className={styles.name}>
        {country.name}
      </Card.Title>
      <Card.Footer className={styles.footer}>
        <p className={styles.info}>Capital: {country.capital}</p>
        <p className={styles.info}>
          População: {country.population.toLocaleString("pt-PT")}
        </p>
      </Card.Footer>
    </Card>
  );
}
