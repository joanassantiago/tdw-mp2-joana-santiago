import { Link, useRouteError } from "react-router";
import styles from "./RouteError.module.css";

export default function RouteError() {
  const error = useRouteError();
  console.error(error);

  return (
    <div className={styles.box}>
      <h1>Ups, esta página rebentou 💥</h1>
      <p className={styles.message}>
        {error?.message ?? "Ocorreu um erro inesperado."}
      </p>
      <Link to="/paises">Voltar à lista de países</Link>
    </div>
  );
}
