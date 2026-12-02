import { NavLink, useNavigate } from "react-router";
import { useLogout, useSession } from "../../hooks/useSession";
import styles from "./UserMenu.module.css";

export default function UserMenu() {
  const { data: user, isPending } = useSession();
  const logout = useLogout();
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/paises");
    logout.mutate();
  }

  if (isPending) return null;

  if (!user) {
    return (
      <NavLink to="/entrar" className={styles.button}>
        Entrar
      </NavLink>
    );
  }

  return (
    <div className={styles.menu}>
      <span className={styles.email}>{user.email}</span>
      <button
        onClick={handleLogout}
        disabled={logout.isPending}
        className={styles.button}
      >
        Sair
      </button>
    </div>
  );
}
