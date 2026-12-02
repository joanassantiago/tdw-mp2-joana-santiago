import { Link, useLocation } from "react-router";
import { useSession } from "../../hooks/useSession";
import { useStamps, useToggleStamp } from "../../hooks/useStamps";
import styles from "./StampButton.module.css";

export default function StampButton({ code }) {
  const { data: user, isPending } = useSession();
  const location = useLocation();
  const stamps = useStamps();
  const toggle = useToggleStamp();

  if (isPending) return null;

  if (!user) {
    return (
      <Link to="/entrar" state={{ from: location }} className={styles.login}>
        Entra para carimbar o passaporte
      </Link>
    );
  }

  if (stamps.isError) {
    return (
      <p className={styles.error}>
        Não foi possível carregar os teus carimbos.{" "}
        <button onClick={() => stamps.refetch()} className={styles.retry}>
          Tentar outra vez
        </button>
      </p>
    );
  }

  const stamped = stamps.data?.some((s) => s.country_code === code) ?? false;
  const busy = stamps.isPending || toggle.isPending;

  return (
    <div>
      <button
        onClick={() => toggle.mutate({ code, stamped })}
        disabled={busy}
        className={
          stamped ? `${styles.button} ${styles.stamped}` : styles.button
        }
      >
        {busy
          ? "Aguarda…"
          : stamped
            ? "Já visitei · remover carimbo"
            : "Carimbar passaporte"}
      </button>
      {toggle.isError && (
        <p className={styles.error}>
          Não foi possível guardar: {toggle.error.message}
        </p>
      )}
    </div>
  );
}
