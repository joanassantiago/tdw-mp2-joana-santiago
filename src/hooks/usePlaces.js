import { useQuery } from "@tanstack/react-query";
import { fetchPlacesNear } from "../api/wikipedia";

export function usePlaces(coords) {
  return useQuery({
    queryKey: ["places", coords?.lat, coords?.lng],
    queryFn: () => fetchPlacesNear(coords),
    enabled: Boolean(coords),
    staleTime: Infinity,
  });
}
