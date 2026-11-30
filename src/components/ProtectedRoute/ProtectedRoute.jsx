import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../../auth/useAuth";
import { Loading } from "../StatusMessage/StatusMessage";

export default function ProtectedRoute() {
  const { status, user } = useAuth();
  const location = useLocation();

  if (status === "loading") return <Loading text="A verificar sessão…" />;

  if (!user) {
    return <Navigate to="/entrar" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
