import { REGIONS, SORTS } from "../../constants/filters";
import styles from "./CountryFilters.module.css";

export default function CountryFilters({ search, region, sort, onChange }) {
  return (
    <div className={styles.filters}>
      <input
        type="search"
        placeholder="Pesquisar país…"
        value={search}
        onChange={(e) => onChange("q", e.target.value)}
        className={styles.input}
      />

      <select
        value={region}
        onChange={(e) => onChange("regiao", e.target.value)}
        className={styles.select}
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
