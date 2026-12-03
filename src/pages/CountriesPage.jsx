import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useCountries } from "../hooks/useCountries";
import CountryCard from "../components/CountryCard/CountryCard";
import CountryFilters from "../components/CountryFilters/CountryFilters";
import Pagination from "../components/Pagination/Pagination";
import Hero from "../components/Hero/Hero";
import { REGIONS } from "../constants/filters";
import { normalize } from "../utils/text";
import {
  Loading,
  ErrorMessage,
} from "../components/StatusMessage/StatusMessage";
import styles from "./CountriesPage.module.css";

const PAGE_SIZE = 25;
const HERO_IMAGE =
  "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/1920px-Moraine_Lake_17092005.jpg";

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
  const pageParam = searchParams.get("pagina");
  const page = Number(pageParam) || 1;

  function updateParam(key, value) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        next.delete("pagina");
        return next;
      },
      { replace: key === "q" },
    );
  }

  function goToPage(newPage) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (newPage > 1) next.set("pagina", newPage);
      else next.delete("pagina");
      return next;
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const visible = (countries ?? [])
    .filter((c) => !region || c.region === REGIONS[region]?.api)
    .filter((c) => normalize(c.name).includes(normalize(search)))
    .sort((a, b) => {
      if (sort === "populacao") return b.population - a.population;
      if (sort === "area") return b.area - a.area;
      return a.name.localeCompare(b.name, "pt");
    });

  const totalPages = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const pageItems = visible.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  useEffect(() => {
    if (!countries || pageParam === null) return;
    if (currentPage > 1 && pageParam === String(currentPage)) return;
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (currentPage > 1) next.set("pagina", currentPage);
        else next.delete("pagina");
        return next;
      },
      { replace: true },
    );
  }, [countries, pageParam, currentPage, setSearchParams]);

  return (
    <>
      <Hero image={HERO_IMAGE} eyebrow="Explora o mundo" title="Travel.ly">
        <p className={styles.intro}>
          {countries?.length ?? "Mais de 250"} países e territórios para
          descobrir. Vê as bandeiras, os vizinhos e os sítios mais conhecidos de
          cada capital, e carimba no teu passaporte os que já visitaste.
        </p>
      </Hero>

      <CountryFilters
        search={search}
        region={region}
        sort={sort}
        onChange={updateParam}
      />

      {isPending && <Loading text="A carregar países…" />}
      {isError && <ErrorMessage error={error} onRetry={refetch} />}

      {countries && (
        <>
          <p className={styles.count}>
            {visible.length} {visible.length === 1 ? "país" : "países"}
          </p>

          {visible.length === 0 ? (
            <p>Nenhum país corresponde à pesquisa.</p>
          ) : (
            <>
              <div className={styles.grid}>
                {pageItems.map((country) => (
                  <CountryCard key={country.code} country={country} />
                ))}
              </div>

              <Pagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            </>
          )}
        </>
      )}
    </>
  );
}
