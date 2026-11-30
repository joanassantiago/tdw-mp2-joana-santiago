import { useQuery } from "@tanstack/react-query";
import { fetchCountry } from "../api/countries";

export function useCountry(code) {
  return useQuery({
    queryKey: ["country", code],
    queryFn: () => fetchCountry(code),
    staleTime: Infinity,
    retry: false,
  });
}
