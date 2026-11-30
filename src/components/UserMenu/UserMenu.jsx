import { NavLink, useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../../auth/useAuth";
import { signOut } from "../../api/auth";
import styles from "./UserMenu.module.css";

export default function UserMenu() {
  const { status, user } = useAuth();
  const navigate = useNavigate();
  const logout = useMutation({
    mutationFn: signOut,
    onMutate: () => navigate("/paises"),
  });

  if (status === "loading") return null;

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
        onClick={() => logout.mutate()}
        disabled={logout.isPending}
        className={styles.button}
      >
        Sair
      </button>
    </div>
  );
}
