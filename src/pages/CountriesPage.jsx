import { useSearchParams } from "react-router";
import { useCountries } from "../hooks/useCountries";
import CountryCard from "../components/CountryCard/CountryCard";
import CountryFilters from "../components/CountryFilters/CountryFilters";
import { REGIONS } from "../constants/filters";
import {
  Loading,
  ErrorMessage,
} from "../components/StatusMessage/StatusMessage";
import styles from "./CountriesPage.module.css";

function normalize(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export default function CountriesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    data: countries,
    isPending,
    isError,
    error,
    refetch,
  } = useCountries();

  const search = searchParams.get("q") ?? "";
  const region = searchParams.get("regiao") ?? "";
  const sort = searchParams.get("ordem") ?? "nome";

  function updateParam(key, value) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: key === "q" },
    );
  }

  if (isPending) return <Loading text="A carregar países…" />;
  if (isError) return <ErrorMessage error={error} onRetry={refetch} />;

  const visible = countries
    .filter((c) => !region || c.region === REGIONS[region]?.api)
    .filter((c) => normalize(c.name).includes(normalize(search)))
    .sort((a, b) => {
      if (sort === "populacao") return b.population - a.population;
      if (sort === "area") return b.area - a.area;
      return a.name.localeCompare(b.name, "pt");
    });

  return (
    <section>
      <h1>Países</h1>

      <CountryFilters
        search={search}
        region={region}
        sort={sort}
        onChange={updateParam}
      />

      <p className={styles.count}>{visible.length} países</p>

      {visible.length === 0 ? (
        <p>Nenhum país corresponde à pesquisa.</p>
      ) : (
        <div className={styles.grid}>
          {visible.map((country) => (
            <CountryCard key={country.code} country={country} />
          ))}
        </div>
      )}
    </section>
  );
}
