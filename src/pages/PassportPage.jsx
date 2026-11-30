import { useAuth } from "../auth/useAuth";

export default function PassportPage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>O meu passaporte</h1>
      <p>Sessão iniciada como {user.email}.</p>
      <p>Em breve: os carimbos dos países que já visitaste. 🛂</p>
    </section>
  );
}
