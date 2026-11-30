import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "./layouts/RootLayout";
import CountriesPage from "./pages/CountriesPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import LoginPage from "./pages/LoginPage";
import PassportPage from "./pages/PassportPage";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import RouteError from "./components/RouteError/RouteError";
// eslint-disable-next-line react-refresh/only-export-components
const CountryDetailPage = lazy(() => import("./pages/CountryDetailPage"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { index: true, element: <Navigate to="/paises" replace /> },
          { path: "paises", element: <CountriesPage /> },
          { path: "paises/:code", element: <CountryDetailPage /> },
          { path: "sobre", element: <AboutPage /> },
          { path: "entrar", element: <LoginPage /> },
          {
            element: <ProtectedRoute />,
            children: [{ path: "passaporte", element: <PassportPage /> }],
          },
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
