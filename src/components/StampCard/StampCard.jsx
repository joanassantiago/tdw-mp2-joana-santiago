import { Link } from "react-router";
import styles from "./StampCard.module.css";

export default function StampCard({ country, visitedAt }) {
  const date = new Date(visitedAt).toLocaleDateString("pt-PT");

  return (
    <Link to={`/paises/${country.code}`} className={styles.stamp}>
      <img src={country.flag} alt="" className={styles.flag} />
      <span className={styles.name}>{country.name}</span>
      <span className={styles.date}>{date}</span>
    </Link>
  );
}
