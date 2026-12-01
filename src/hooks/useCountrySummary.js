import { useQuery } from "@tanstack/react-query";
import { fetchCountrySummary } from "../api/wikipedia";

export function useCountrySummary(country) {
  return useQuery({
    queryKey: ["summary", country.code],
    queryFn: () => fetchCountrySummary(country),
    staleTime: Infinity,
  });
}
