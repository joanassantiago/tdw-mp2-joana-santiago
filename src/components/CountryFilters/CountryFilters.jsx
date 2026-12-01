import { REGIONS, SORTS } from "../../constants/filters";
import styles from "./CountryFilters.module.css";

export default function CountryFilters({ search, region, sort, onChange }) {
  return (
    <div className={styles.filters}>
      <label className={styles.search}>
        <input
          type="search"
          placeholder="Pesquisar país…"
          value={search}
          onChange={(e) => onChange("q", e.target.value)}
          className={styles.input}
          aria-label="Pesquisar país"
        />
        <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      </label>

      <select
        value={region}
        onChange={(e) => onChange("regiao", e.target.value)}
        className={styles.select}
        aria-label="Região"
      >
        <option value="">Todas as regiões</option>
        {Object.entries(REGIONS).map(([value, { label }]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => onChange("ordem", e.target.value)}
        className={styles.select}
        aria-label="Ordenar por"
      >
        {Object.entries(SORTS).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
