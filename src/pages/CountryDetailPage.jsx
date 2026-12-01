import { Link, useLocation, useParams } from "react-router";
import { useCountry } from "../hooks/useCountry";
import { usePlaces } from "../hooks/usePlaces";
import Hero from "../components/Hero/Hero";
import CountryFacts from "../components/CountryFacts/CountryFacts";
import BorderCountries from "../components/BorderCountries/BorderCountries";
import PlacesToVisit from "../components/PlacesToVisit/PlacesToVisit";
import StampButton from "../components/StampButton/StampButton";
import {
  Loading,
  ErrorMessage,
} from "../components/StatusMessage/StatusMessage";
import styles from "./CountryDetailPage.module.css";
import CountrySummary from "../components/CountrySummary/CountrySummary";
import { useCapitalPhoto } from "../hooks/useCapitalPhoto";

export default function CountryDetailPage() {
  const { code } = useParams();
  const location = useLocation();
  const {
    data: country,
    isPending,
    isError,
    error,
  } = useCountry(code.toUpperCase());
  const { data: places } = usePlaces(country?.capitalCoords);

  const capitalPhoto = useCapitalPhoto(country);

  const heroImage = capitalPhoto.isLoading
    ? undefined
    : (capitalPhoto.data ?? places?.[0]?.image);

  const backTo = `/paises${location.state?.fromSearch ?? ""}`;

  return (
    <article>
      {isPending && <Loading text="A carregar país…" />}
      {isError && <ErrorMessage error={error} />}

      {country && (
        <>
          <Hero
            image={heroImage}
            eyebrow={
              <>
                <img src={country.flag} alt="" className={styles.flag} />
                {country.capital}
              </>
            }
            title={country.name}
          >
            <p className={styles.official}>{country.officialName}</p>
            <StampButton code={country.code} />
          </Hero>

          <Link to={backTo} className={styles.back}>
            ← Voltar à lista
          </Link>

          <CountrySummary country={country} />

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
