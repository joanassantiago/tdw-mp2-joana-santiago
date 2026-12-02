import { useState } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";
import { useLogin, useSession, useSignUp } from "../hooks/useSession";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: user } = useSession();

  const isSignUp = searchParams.get("modo") === "registo";
  const redirectTo = location.state?.from?.pathname ?? "/passaporte";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = useLogin();
  const signUp = useSignUp();
  const auth = isSignUp ? signUp : login;

  if (user) return <Navigate to={redirectTo} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    auth.mutate(
      { email, password },
      { onSuccess: () => navigate(redirectTo, { replace: true }) },
    );
  }

  function toggleMode() {
    login.reset();
    signUp.reset();
    setSearchParams(isSignUp ? {} : { modo: "registo" }, {
      replace: true,
      state: location.state,
    });
  }

  return (
    <section className={styles.box}>
      <h1>{isSignUp ? "Criar conta" : "Entrar"}</h1>
      <p className={styles.hint}>
        Precisas de conta para guardares o teu passaporte de viagens.
      </p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.field}>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>

        <label className={styles.field}>
          Palavra-passe
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete={isSignUp ? "new-password" : "current-password"}
          />
        </label>

        {auth.isError && <p className={styles.error}>{auth.error.message}</p>}

        <button
          type="submit"
          disabled={auth.isPending}
          className={styles.submit}
        >
          {auth.isPending ? "Aguarda…" : isSignUp ? "Criar conta" : "Entrar"}
        </button>
      </form>

      <button onClick={toggleMode} className={styles.switch}>
        {isSignUp ? "Já tenho conta — entrar" : "Ainda não tenho conta — criar"}
      </button>
    </section>
  );
}
