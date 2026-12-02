import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchSession, signIn, signOut, signUp } from "../api/auth";

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: fetchSession,
    staleTime: Infinity,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signIn,
    onSuccess: (data) => queryClient.setQueryData(["session"], data.user),
  });
}

export function useSignUp() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signUp,
    onSuccess: (data) =>
      queryClient.setQueryData(["session"], data.session ? data.user : null),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.setQueryData(["session"], null);
      queryClient.removeQueries({ queryKey: ["stamps"] });
    },
  });
}
