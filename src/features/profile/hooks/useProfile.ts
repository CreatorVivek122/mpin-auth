import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../auth/store/useAuthStore";
import { profileApi } from "../api/profile.api";

export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ["me"],
    queryFn: () => profileApi.getMe(),
    enabled: isAuthenticated,
  });
};
