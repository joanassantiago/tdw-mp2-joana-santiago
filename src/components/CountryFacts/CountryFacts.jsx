import { REGIONS } from "../../constants/filters";
import styles from "./CountryFacts.module.css";

function regionLabel(apiRegion) {
  const region = Object.values(REGIONS).find((r) => r.api === apiRegion);
  return region?.label ?? apiRegion;
}

export default function CountryFacts({ country }) {
  const facts = [
    { label: "Capital", value: country.capital },
    {
      label: "Região",
      value: `${regionLabel(country.region)} · ${country.subregion}`,
    },
    {
      label: "População",
      value: country.population.toLocaleString("pt-PT"),
    },
    { label: "Área", value: `${country.area.toLocaleString("pt-PT")} km²` },
    {
      label: "Moeda",
      value:
        country.currencies
          .map((c) => `${c.name} (${c.symbol ?? c.code})`)
          .join(", ") || "—",
    },
    { label: "Línguas", value: country.languages.join(", ") || "—" },
    { label: "Fusos horários", value: country.timezones.join(", ") || "—" },
  ];

  return (
    <dl className={styles.facts}>
      {facts.map((fact) => (
        <div key={fact.label} className={styles.fact}>
          <dt className={styles.label}>{fact.label}</dt>
          <dd className={styles.value}>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
