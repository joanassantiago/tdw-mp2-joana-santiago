import { Link, useLocation, useParams } from "react-router";
import { useCountry } from "../hooks/useCountry";
import CountryFacts from "../components/CountryFacts/CountryFacts";
import BorderCountries from "../components/BorderCountries/BorderCountries";
import PlacesToVisit from "../components/PlacesToVisit/PlacesToVisit";
import StampButton from "../components/StampButton/StampButton";

import {
  Loading,
  ErrorMessage,
} from "../components/StatusMessage/StatusMessage";
import styles from "./CountryDetailPage.module.css";

export default function CountryDetailPage() {
  const { code } = useParams();
  const location = useLocation();
  const {
    data: country,
    isPending,
    isError,
    error,
  } = useCountry(code.toUpperCase());

  const backTo = `/paises${location.state?.fromSearch ?? ""}`;

  return (
    <article>
      <Link to={backTo} className={styles.back}>
        ← Voltar à lista
      </Link>

      {isPending && <Loading text="A carregar país…" />}
      {isError && <ErrorMessage error={error} />}

      {country && (
        <>
          <header className={styles.header}>
            <img
              src={country.flag}
              alt={`Bandeira de ${country.name}`}
              className={styles.flag}
            />
            <div>
              <h1 className={styles.name}>{country.name}</h1>
              <p className={styles.official}>{country.officialName}</p>
              <div className={styles.stamp}>
                <StampButton code={country.code} />
              </div>
            </div>
          </header>

          <CountryFacts country={country} />

          {country.capitalCoords && (
            <>
              <h2 className={styles.subtitle}>
                O que visitar perto da capital
              </h2>
              <PlacesToVisit coords={country.capitalCoords} />
            </>
          )}

          <h2 className={styles.subtitle}>Países vizinhos</h2>
          <BorderCountries codes={country.borders} />
        </>
      )}
    </article>
  );
}
