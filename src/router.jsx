import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "./layouts/RootLayout";
import CountriesPage from "./pages/CountriesPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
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
          { path: "*", element: <NotFoundPage /> },
        ],
      },
    ],
  },
]);
