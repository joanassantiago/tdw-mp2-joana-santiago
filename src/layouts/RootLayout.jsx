import { NavLink, Outlet } from "react-router";
import styles from "./RootLayout.module.css";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function RootLayout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <NavLink to="/paises" className={styles.logo}>
          🌍 Passaporte
        </NavLink>

        <nav className={styles.nav}>
          <NavLink to="/paises" className={navClass}>
            Países
          </NavLink>
          <NavLink to="/sobre" className={navClass}>
            Sobre
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        Dados: REST Countries · Projeto TDW 2026/27
      </footer>
    </div>
  );
}
