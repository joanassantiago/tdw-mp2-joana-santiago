import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "./layouts/RootLayout";
import CountriesPage from "./pages/CountriesPage";
import CountryDetailPage from "./pages/CountryDetailPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to="/paises" replace /> },
      { path: "paises", element: <CountriesPage /> },
      { path: "paises/:code", element: <CountryDetailPage /> },
      { path: "sobre", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
