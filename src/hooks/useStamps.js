import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addStamp, fetchStamps, removeStamp } from "../api/stamps";
import { useAuth } from "../auth/useAuth";

export function useStamps() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["stamps", user?.id],
    queryFn: fetchStamps,
    enabled: Boolean(user),
  });
}

export function useToggleStamp() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ code, stamped }) =>
      stamped ? removeStamp(code) : addStamp(code),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["stamps", user?.id] }),
  });
}
