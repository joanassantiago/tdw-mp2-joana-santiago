import { Link } from "react-router";
import { useCountries } from "../../hooks/useCountries";
import { Loading, ErrorMessage } from "../StatusMessage/StatusMessage";
import styles from "./BorderCountries.module.css";

export default function BorderCountries({ codes }) {
  const {
    data: countries,
    isPending,
    isError,
    error,
    refetch,
  } = useCountries();

  if (codes.length === 0) {
    return <p>Não tem fronteiras terrestres.</p>;
  }

  if (isPending) return <Loading text="A carregar países vizinhos…" />;
  if (isError) return <ErrorMessage error={error} onRetry={refetch} />;

  return (
    <ul className={styles.list}>
      {codes.map((code) => {
        const neighbour = countries.find((c) => c.code === code);
        return (
          <li key={code}>
            <Link to={`/paises/${code}`} className={styles.chip}>
              {neighbour && (
                <img src={neighbour.flag} alt="" className={styles.flag} />
              )}
              {neighbour?.name ?? code}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
