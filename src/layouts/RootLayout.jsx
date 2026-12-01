import { NavLink, Outlet } from "react-router";
import styles from "./RootLayout.module.css";
import { Suspense } from "react";
import { Loading } from "../components/StatusMessage/StatusMessage";
import UserMenu from "../components/UserMenu/UserMenu";

function navClass({ isActive }) {
  return isActive ? `${styles.link} ${styles.active}` : styles.link;
}

export default function RootLayout() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <NavLink to="/paises" className={styles.logo}>
          Travel.ly
        </NavLink>

        <nav className={styles.nav}>
          <NavLink to="/paises" className={navClass}>
            Países
          </NavLink>
          <NavLink to="/passaporte" className={navClass}>
            Passaporte
          </NavLink>
          <NavLink to="/sobre" className={navClass}>
            Sobre
          </NavLink>
          <UserMenu />
        </nav>
      </header>

      <main className={styles.main}>
        <Suspense fallback={<Loading text="A carregar página…" />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className={styles.footer}>
        Dados: REST Countries · Wikipédia · Projeto TDW 2026/27
      </footer>
    </div>
  );
}
