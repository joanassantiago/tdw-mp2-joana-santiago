import { Link } from "react-router";
import { useSession } from "../hooks/useSession";
import { useCountries } from "../hooks/useCountries";
import { useStamps } from "../hooks/useStamps";
import StampCard from "../components/StampCard/StampCard";
import {
  Loading,
  ErrorMessage,
} from "../components/StatusMessage/StatusMessage";
import styles from "./PassportPage.module.css";

export default function PassportPage() {
  const { data: user } = useSession();
  const stamps = useStamps();
  const countries = useCountries();

  const isPending = stamps.isPending || countries.isPending;
  const error = stamps.error ?? countries.error;

  const visited =
    stamps.data && countries.data
      ? stamps.data
          .map((stamp) => ({
            ...stamp,
            country: countries.data.find((c) => c.code === stamp.country_code),
          }))
          .filter((stamp) => stamp.country)
      : [];

  const continents = new Set(visited.map((s) => s.country.region)).size;
  const percent = countries.data
    ? ((visited.length / countries.data.length) * 100).toFixed(1)
    : 0;

  return (
    <section>
      <h1>O meu passaporte</h1>
      <p className={styles.owner}>{user.email}</p>

      {isPending && <Loading text="A abrir o passaporte…" />}
      {error && (
        <ErrorMessage
          error={error}
          onRetry={() => {
            stamps.refetch();
            countries.refetch();
          }}
        />
      )}

      {!isPending && !error && (
        <>
          <dl className={styles.stats}>
            <div>
              <dt>Países</dt>
              <dd>{visited.length}</dd>
            </div>
            <div>
              <dt>Continentes</dt>
              <dd>{continents}</dd>
            </div>
            <div>
              <dt>do mundo</dt>
              <dd>{percent}%</dd>
            </div>
          </dl>

          {visited.length === 0 ? (
            <p className={styles.empty}>
              Ainda não tens carimbos.{" "}
              <Link to="/paises">Explora os países</Link> e carimba os que já
              visitaste.
            </p>
          ) : (
            <div className={styles.grid}>
              {visited.map((stamp) => (
                <StampCard
                  key={stamp.country_code}
                  country={stamp.country}
                  visitedAt={stamp.visited_at}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
