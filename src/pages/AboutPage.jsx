import { Link } from "react-router";
import styles from "./AboutPage.module.css";

const FEATURES = [
  {
    title: "Explorar países",
    text: "Pesquisa, filtra por região e ordena mais de 250 países e territórios. Os filtros e a página ficam guardados no URL.",
  },
  {
    title: "Conhecer cada país",
    text: "Bandeira, capital, moeda, línguas, fronteiras e uma descrição curta, tudo numa só página.",
  },
  {
    title: "Descobrir a capital",
    text: "Os sítios mais conhecidos perto da capital, escolhidos pelo número de línguas em que têm artigo na Wikipédia.",
  },
  {
    title: "Carimbar o passaporte",
    text: "Cria conta, marca os países que já visitaste e vê quantos continentes e que parte do mundo já conheces.",
  },
];

const SOURCES = [
  {
    name: "REST Countries",
    url: "https://restcountries.com",
    use: "Dados dos países: nomes em português, bandeiras, capitais, moedas, línguas e fronteiras.",
  },
  {
    name: "Wikipédia",
    url: "https://pt.wikipedia.org",
    use: "Descrição de cada país e os sítios a visitar perto da capital, com fotografias.",
  },
  {
    name: "Supabase",
    url: "https://supabase.com",
    use: "Contas de utilizador e base de dados onde ficam guardados os carimbos de cada pessoa.",
  },
];

const TECH = [
  "React",
  "Vite",
  "React Router",
  "TanStack Query",
  "CSS Modules",
  "Supabase",
  "GitHub Actions",
  "Vercel",
];

export default function AboutPage() {
  return (
    <section className={styles.page}>
      <p className={styles.eyebrow}>Sobre o projeto</p>
      <h1 className={styles.title}>Travel.ly</h1>
      <p className={styles.intro}>
        Um explorador de países para quem gosta de viajar. Serve para descobrir
        destinos novos e para guardar, num passaporte digital, os países onde já
        estiveste.
      </p>

      <h2 className={styles.subtitle}>O que podes fazer</h2>
      <ol className={styles.features}>
        {FEATURES.map((feature, i) => (
          <li key={feature.title} className={styles.feature}>
            <span className={styles.number}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureText}>{feature.text}</p>
          </li>
        ))}
      </ol>

      <h2 className={styles.subtitle}>De onde vêm os dados</h2>
      <ul className={styles.sources}>
        {SOURCES.map((source) => (
          <li key={source.name} className={styles.source}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.name}
            </a>
            <p>{source.use}</p>
          </li>
        ))}
      </ul>

      <h2 className={styles.subtitle}>Como foi feito</h2>
      <ul className={styles.tech}>
        {TECH.map((name) => (
          <li key={name} className={styles.chip}>
            {name}
          </li>
        ))}
      </ul>

      <p className={styles.credits}>
        Projeto da unidade curricular de Tecnologias e Desenvolvimento Web,
        2026/27 - Joana Santiago, 119705 <br />
        Fotografia da página inicial: Moraine Lake, de Gorgo (domínio público,
        Wikimedia Commons).
      </p>
      <div className={styles.botao}>
        <Link to="/paises" className={styles.cta}>
          Começar a explorar →
        </Link>
      </div>
    </section>
  );
}
