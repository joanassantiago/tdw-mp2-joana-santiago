import { useState } from "react";
import {
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";
import { useMutation } from "@tanstack/react-query";
import { signIn, signUp } from "../api/auth";
import { useAuth } from "../auth/useAuth";
import styles from "./LoginPage.module.css";

export default function LoginPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const isSignUp = searchParams.get("modo") === "registo";
  const redirectTo = location.state?.from?.pathname ?? "/passaporte";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const auth = useMutation({
    mutationFn: isSignUp ? signUp : signIn,
    onSuccess: () => navigate(redirectTo, { replace: true }),
  });

  if (user) return <Navigate to={redirectTo} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    auth.mutate({ email, password });
  }

  function toggleMode() {
    auth.reset();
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
