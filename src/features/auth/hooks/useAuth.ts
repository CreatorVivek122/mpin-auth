import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../api/auth.api";
import { useAuthStore } from "../store/useAuthStore";
import { LoginInput, RegisterInput } from "../types/auth.types";

export const useAuth = () => {
  const queryClient = useQueryClient();
  const setAuth = useAuthStore((state) => state.setAuth);
  const logoutStore = useAuthStore((state) => state.logout);

  const registerMutation = useMutation({
    mutationFn: (data: RegisterInput) => authApi.register(data),
    onSuccess: (response) => {
      if (response.success) {
        // Automatically login or redirected to login
      }
    },
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginInput) => authApi.login(data),
    onSuccess: (response) => {
      if (response.success) {
        setAuth(response.data.user, response.data.token);
        queryClient.invalidateQueries({ queryKey: ["user"] });
      }
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      logoutStore();
      queryClient.clear();
    },
  });

  return {
    register: registerMutation,
    login: loginMutation,
    logout: logoutMutation,
  };
};
