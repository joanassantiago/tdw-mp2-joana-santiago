import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addStamp, fetchStamps, removeStamp } from "../api/stamps";
import { useSession } from "./useSession";

export function useStamps() {
  const { data: user } = useSession();
  return useQuery({
    queryKey: ["stamps", user?.id],
    queryFn: fetchStamps,
    enabled: Boolean(user),
  });
}

export function useToggleStamp() {
  const { data: user } = useSession();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ code, stamped }) =>
      stamped ? removeStamp(code) : addStamp(code),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["stamps", user?.id] }),
  });
}
