import { Navigate, Outlet, useLocation } from "react-router";
import { useSession } from "../../hooks/useSession";
import { Loading, ErrorMessage } from "../StatusMessage/StatusMessage";

export default function ProtectedRoute() {
  const { data: user, isPending, isError, error, refetch } = useSession();
  const location = useLocation();

  if (isPending) return <Loading text="A verificar sessão…" />;
  if (isError) return <ErrorMessage error={error} onRetry={refetch} />;

  if (!user) {
    return <Navigate to="/entrar" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
