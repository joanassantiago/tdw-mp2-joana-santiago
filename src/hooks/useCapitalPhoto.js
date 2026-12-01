import { useQuery } from "@tanstack/react-query";
import { fetchCapitalPhoto } from "../api/wikipedia";

export function useCapitalPhoto(country) {
  return useQuery({
    queryKey: ["capitalPhoto", country?.code],
    queryFn: () => fetchCapitalPhoto(country),
    enabled: Boolean(country) && country.capital !== "—",
    staleTime: Infinity,
  });
}
