import apiClient from "../../../services/apiClient";
import { LoginInput, RegisterInput } from "./../types/auth.types";

export const authApi = {
  register: async (data: RegisterInput) => {
    const response = await apiClient.post("/api/auth/register", data);
    return response.data;
  },
  login: async (data: LoginInput) => {
    const response = await apiClient.post("/api/auth/login", data);
    return response.data;
  },
  logout: async () => {
    const response = await apiClient.post("/api/auth/logout");
    return response.data;
  },
  storePushToken: async (pushToken: string) => {
    const response = await apiClient.post("/api/auth/push-token", {
      pushToken,
    });
    return response.data;
  },
};
